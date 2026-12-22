package com.itqan.nourallah;

import android.content.Context;
import android.content.SharedPreferences;

/** تخزين إعدادات الأذان والمواقيت المحسوبة */
public class AdhanPrefs {
    private static final String P = "nour_adhan";

    public static SharedPreferences sp(Context c) {
        return c.getSharedPreferences(P, Context.MODE_PRIVATE);
    }

    public static void setConfig(Context c, String json) {
        sp(c).edit().putString("cfg", json).apply();
    }
    public static String config(Context c) {
        return sp(c).getString("cfg", "");
    }
    public static boolean enabled(Context c) {
        return sp(c).getBoolean("on", false);
    }
    public static void setEnabled(Context c, boolean v) {
        sp(c).edit().putBoolean("on", v).apply();
    }
    public static boolean prayerOn(Context c, String key) {
        return sp(c).getBoolean("p_" + key, true);
    }
    public static void setPrayer(Context c, String key, boolean v) {
        sp(c).edit().putBoolean("p_" + key, v).apply();
    }
    public static String muezzin(Context c) {
        return sp(c).getString("muezzin", "mulla");
    }
    public static void setMuezzin(Context c, String id) {
        sp(c).edit().putString("muezzin", id).apply();
    }
    public static void setLocation(Context c, String city, double lat, double lon) {
        sp(c).edit().putString("city", city).putString("lat", String.valueOf(lat))
                .putString("lon", String.valueOf(lon)).apply();
    }
    public static String city(Context c) { return sp(c).getString("city", ""); }
    public static double lat(Context c) {
        try { return Double.parseDouble(sp(c).getString("lat", "0")); } catch (Exception e) { return 0; }
    }
    public static double lon(Context c) {
        try { return Double.parseDouble(sp(c).getString("lon", "0")); } catch (Exception e) { return 0; }
    }
    /** كاش مواقيت الشهر: "yyyy-MM|fajr=HH:mm;dhuhr=..." بشكل مبسط */
    public static void setMonthCache(Context c, String key, String value) {
        sp(c).edit().putString("m_" + key, value).apply();
    }
    public static String monthCache(Context c, String key) {
        return sp(c).getString("m_" + key, "");
    }
    public static void setLastSchedule(Context c, String s) {
        sp(c).edit().putString("lastSchedule", s).apply();
    }
    public static String lastSchedule(Context c) {
        return sp(c).getString("lastSchedule", "");
    }
}
