package com.itqan.nourallah;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.IBinder;
import android.util.Log;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;

/** يشغّل صوت الأذان من ملفات التطبيق نفسها (أوفلاين) مع إشعار فيه زرار إيقاف */
public class AdhanService extends Service {
    private static final String CH = "adhan_play";
    private static final int NID = 4711;
    private MediaPlayer player;

    private static final String[][] FILES = {
            {"mulla", "site/audio/adhan/makkah-mulla.mp3"},
            {"khuj-dhuhr", "site/audio/adhan/makkah-khuj-dhuhr.mp3"},
            {"khuj-maghrib", "site/audio/adhan/makkah-khuj-maghrib.mp3"},
            {"bukhari", "site/audio/adhan/madinah-bukhari-fajr.mp3"},
            {"husary", "site/audio/adhan/egypt-husary.mp3"},
            {"ali-mahmoud", "site/audio/adhan/egypt-ali-mahmoud.mp3"},
            {"afasy", "site/audio/adhan/famous-afasy.mp3"},
            {"afasy-fajr", "site/audio/adhan/famous-afasy-fajr.mp3"},
            {"emadi", "site/audio/adhan/famous-emadi.mp3"},
            {"yusuf-islam", "site/audio/adhan/famous-yusuf-islam.mp3"}
    };

    private static String assetFor(String id) {
        for (String[] f : FILES) if (f[0].equals(id)) return f[1];
        return FILES[0][1];
    }

    private String prayerAr(String k) {
        if (k == null) return "";
        switch (k) {
            case "fajr": return "الفجر";
            case "dhuhr": return "الظهر";
            case "asr": return "العصر";
            case "maghrib": return "المغرب";
            case "isha": return "العشاء";
            default: return k;
        }
    }

    private void channel() {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null || nm.getNotificationChannel(CH) != null) return;
        NotificationChannel c = new NotificationChannel(CH, "الأذان", NotificationManager.IMPORTANCE_HIGH);
        c.setDescription("تشغيل صوت الأذان في وقت الصلاة");
        c.setSound(null, null);
        nm.createNotificationChannel(c);
    }

    private Notification build(String prayer) {
        Intent stop = new Intent(this, AdhanService.class);
        stop.setAction("STOP");
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent piStop = PendingIntent.getService(this, 99, stop, flags);
        Intent open = new Intent(this, MainActivity.class);
        PendingIntent piOpen = PendingIntent.getActivity(this, 98, open, flags);

        Notification.Builder b = (Build.VERSION.SDK_INT >= 26)
                ? new Notification.Builder(this, CH) : new Notification.Builder(this);
        b.setContentTitle("الأذان — " + prayerAr(prayer))
                .setContentText("الله أكبر — اضغط لإيقاف الصوت")
                .setSmallIcon(android.R.drawable.ic_lock_silent_mode_off)
                .setOngoing(true)
                .setContentIntent(piOpen)
                .addAction(new Notification.Action.Builder(
                        android.R.drawable.ic_media_pause, "إيقاف", piStop).build());
        return b.build();
    }

    /** ملف الصوت في assets قد يكون مضغوط في الـAPK — ننسخه مرة واحدة للكاش ونشغّله من ملف */
    private File cached(String asset) {
        try {
            File dir = new File(getCacheDir(), "adhan");
            if (!dir.exists()) dir.mkdirs();
            File out = new File(dir, new File(asset).getName());
            if (out.exists() && out.length() > 10000) return out;
            InputStream in = getAssets().open(asset);
            FileOutputStream fo = new FileOutputStream(out);
            byte[] buf = new byte[65536];
            int r;
            while ((r = in.read(buf)) > 0) fo.write(buf, 0, r);
            fo.close();
            in.close();
            return out;
        } catch (Exception e) {
            Log.e("AdhanService", "cache fail " + e);
            return null;
        }
    }

    private void play(String muezzin) {
        stopPlay();
        String asset = assetFor(muezzin == null ? "mulla" : muezzin);
        File f = cached(asset);
        try {
            player = new MediaPlayer();
            if (f != null) player.setDataSource(f.getAbsolutePath());
            else {
                android.content.res.AssetFileDescriptor afd = getAssets().openFd(asset);
                player.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
                afd.close();
            }
            AudioAttributes aa = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build();
            player.setAudioAttributes(aa);
            player.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                public void onCompletion(MediaPlayer mp) { stopSelf(); }
            });
            player.prepare();
            player.start();
        } catch (Exception e) {
            Log.e("AdhanService", "play fail " + e);
            stopSelf();
        }
    }

    private void stopPlay() {
        try { if (player != null) { player.stop(); player.release(); } } catch (Exception ignored) { }
        player = null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        channel();
        String action = intent != null ? intent.getAction() : null;
        if ("STOP".equals(action)) {
            stopPlay();
            stopForeground(true);
            stopSelf();
            return START_NOT_STICKY;
        }
        String prayer = intent != null ? intent.getStringExtra("prayer") : "";
        String muezzin = intent != null ? intent.getStringExtra("muezzin") : AdhanPrefs.muezzin(this);
        startForeground(NID, build(prayer));
        play(muezzin);
        return START_NOT_STICKY;
    }

    @Override
    public void onDestroy() {
        stopPlay();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
