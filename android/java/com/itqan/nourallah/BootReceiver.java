package com.itqan.nourallah;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** بعد إعادة تشغيل الموبايل أو تغيير المنطقة الزمنية: نعيد جدولة كل الأذانات */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            if (intent != null) {
                String a = intent.getAction();
                if (Intent.ACTION_TIMEZONE_CHANGED.equals(a)) {
                    /* تغيّر التوقيت: نمسح كاش المواقيت عشان يتجاب بتوقيت الجهاز الجديد */
                    AdhanPrefs.setMonthCache(context, AdhanTimes.monthKey(AdhanTimes.today()), "");
                }
            }
            AdhanScheduler.scheduleIfEnabled(context);
        } catch (Exception ignored) { }
    }
}
