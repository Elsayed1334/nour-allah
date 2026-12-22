package com.itqan.nourallah;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import java.util.Calendar;

/** جدولة الأذان بدقة لكل صلاة (AlarmManager exact) */
public class AdhanScheduler {
    public static final int DAYS_AHEAD = 7;

    private static PendingIntent pi(Context c, String prayer, long when) {
        Intent i = new Intent(c, AdhanReceiver.class);
        i.setAction("com.itqan.nourallah.ADHAN");
        i.putExtra("prayer", prayer);
        i.putExtra("muezzin", AdhanPrefs.muezzin(c));
        int code = (prayer + when).hashCode();
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(c, code, i, flags);
    }

    public static boolean canExact(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    /** يجدول كل الأذانات من الآن لـ ٧ أيام. يرجّع عدد اللي اتجدول. */
    public static int scheduleAll(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return 0;
        int n = 0;
        long now = System.currentTimeMillis();
        boolean exact = canExact(c);
        StringBuilder log = new StringBuilder();
        for (int d = 0; d < DAYS_AHEAD; d++) {
            Calendar day = AdhanTimes.today();
            day.add(Calendar.DAY_OF_YEAR, d);
            String[] t = AdhanTimes.timesFor(c, day);
            if (t == null) continue;
            for (int k = 0; k < AdhanTimes.KEYS.length; k++) {
                String key = AdhanTimes.KEYS[k];
                if (!AdhanPrefs.prayerOn(c, key)) continue;
                long when = AdhanTimes.toMillis(day, t[k]);
                if (when <= now + 30000) continue;      /* فات أو قريب جدًا */
                PendingIntent p = pi(c, key, when);
                try {
                    if (exact) {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, p);
                    } else {
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, p);
                    }
                    n++;
                    log.append(key).append('@').append(when).append(' ');
                } catch (SecurityException se) {
                    try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, p); n++; }
                    catch (Exception ignored) { }
                }
            }
        }
        AdhanPrefs.setLastSchedule(c, log.toString());
        return n;
    }

    public static void scheduleIfEnabled(Context c) {
        if (!AdhanPrefs.enabled(c)) return;
        scheduleAll(c);
    }
}
