// 抖音小游戏入口：所有模块通过 UMD 的 CommonJS 分支加载。
globalThis.__STAR_TRAIL_BOOT_AT__ = Date.now();
try {
  require('./src/main.js');
} catch (e) {
  console.error('[STAR_TRAIL_BOOT]', e && e.stack || e);
  try {
    if (typeof tt !== 'undefined' && typeof tt.reportAnalytics === 'function') {
      tt.reportAnalytics('boot_error', { message: String(e && e.message || e).slice(0, 200) });
    }
  } catch (_) { /* ignore */ }
  throw e;
}
