// Set to false when the studio is ready to return to the public.
export const maintenanceMode=true;

export function maintenancePage(){
 const html=`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARABESQUE | صيانة</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at top,#173d58,#081422 65%);color:#e2f1ff;font-family:Tahoma,Arial,sans-serif}
main{max-width:560px;width:100%;padding:clamp(28px,6vw,52px);border:1px solid #315574;border-radius:22px;background:#102237;box-shadow:0 20px 55px #030b1680;text-align:center}
.mark{display:inline-grid;place-items:center;width:66px;height:66px;border:1px solid #66d9ff;border-radius:18px;color:#8bddff;font:700 38px Arial;background:#142d46}
small{display:block;margin:18px 0 8px;color:#83dcff;font:600 13px Arial;letter-spacing:3px;direction:ltr}
h1{font-size:30px;line-height:1.5;margin:12px 0}p{color:#adc5d8;line-height:1.8;margin:6px 0}.en{direction:ltr;border-top:1px solid #294960;margin-top:18px;padding-top:14px}
</style></head><body><main><div class="mark">A</div><small>ARABESQUE</small>
<h1>الموقع تحت التطوير</h1><p>نجهّز تجربة الاستوديو الجديدة. يرجى العودة لاحقًا.</p>
<div class="en" lang="en"><p>Our studio website is temporarily under maintenance. Please check back later.</p></div>
</main></body></html>`;
 return new Response(html,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Retry-After':'3600'}});
}
