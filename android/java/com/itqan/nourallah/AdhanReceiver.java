package com.itqan.nourallah;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** ينضرب في ميعاد الصلاة: يشغّل الخدمة ويجدول اللي بعده */
public class AdhanReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String prayer = intent.getStringExtra("prayer");
        String muezzin = intent.getStringExtra("muezzin");
        if (muezzin == null) muezzin = AdhanPrefs.muezzin(context);
        Intent svc = new Intent(context, AdhanService.class);
        svc.setAction("PLAY");
        svc.putExtra("prayer", prayer);
        svc.putExtra("muezzin", muezzin);
        if (Build.VERSION.SDK_INT >= 26) context.startForegroundService(svc);
        else context.startService(svc);
        /* نكمل جدولة الأيام الجاية (اليوم اللي بعده غالبًا لسه متجدولش) */
        try { AdhanScheduler.scheduleIfEnabled(context); } catch (Exception ignored) { }
    }
}
