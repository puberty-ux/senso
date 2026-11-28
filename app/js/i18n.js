/* English and Dari wording. Keys are grouped by screen. */
(function (root) {
  'use strict';
  const S = {
    // navigation
    nav_sell: ['Sell', 'فروش'], nav_orders: ['Orders', 'سفارش‌ها'], nav_reports: ['Reports', 'گزارش'],
    nav_money: ['Money', 'حساب'], nav_customers: ['Customers', 'مشتریان'], nav_menu: ['Menu', 'منو'],
    nav_stock: ['Stock', 'گدام'], nav_buy: ['Buy', 'خرید'], nav_make: ['Make', 'تهیه'], nav_settings: ['Settings', 'تنظیمات'],
    nav_more: ['More', 'بیشتر'],
    // common
    save: ['Save', 'ذخیره'], cancel: ['Cancel', 'لغو'], close: ['Close', 'بستن'], delete: ['Delete', 'حذف'], add: ['Add', 'افزودن'],
    edit: ['Edit', 'ویرایش'], search: ['Search', 'جستجو'], confirm_again: ['Press again to confirm', 'برای تایید دوباره بزنید'],
    today: ['Today', 'امروز'], yesterday: ['Yesterday', 'دیروز'], all: ['All', 'همه'], note: ['Note', 'یادداشت'], amount: ['Amount', 'مقدار پول'],
    date: ['Date', 'تاریخ'], name: ['Name', 'نام'], phone: ['Phone', 'شماره تماس'], optional: ['Optional', 'اختیاری'],
    saved: ['Saved', 'ذخیره شد'], deleted: ['Deleted', 'حذف شد'], copied: ['Copied', 'کاپی شد'], none_yet: ['Nothing yet', 'هنوز چیزی نیست'],
    items_n: ['{n} item|{n} items', '{n} قلم'], orders_n: ['{n} order|{n} orders', '{n} سفارش'], each: ['each', 'هر دانه'],
    // sell
    find_item: ['Find an item', 'جستجوی جنس'], everything: ['Everything', 'همه'], new_order: ['New order', 'سفارش جدید'],
    no_items: ['No items yet', 'هنوز چیزی انتخاب نشده'], tap_to_start: ['Tap a drink or dessert to start an order.', 'برای شروع سفارش روی یک نوشیدنی یا دسر بزنید.'],
    dine: ['Dine in', 'داخل کافه'], take: ['Takeaway', 'بیرون‌بر'], delivery: ['Delivery', 'تحویل به خانه'],
    table: ['Table or name', 'میز یا نام'], discount: ['Discount', 'تخفیف'], customer: ['Customer', 'مشتری'], no_customer: ['No customer', 'بدون مشتری'],
    pick_customer: ['Choose customer', 'انتخاب مشتری'], points_use: ['Use points', 'استفاده از امتیاز'], has_points: ['{n} points', '{n} امتیاز'],
    subtotal: ['Subtotal', 'جمع'], tax: ['Tax', 'مالیات'], total: ['Total', 'مجموع'], points_disc: ['Points', 'امتیاز'],
    pay_by: ['Payment', 'نوع پرداخت'], credit: ['Credit (pay later)', 'قرض (بعداً پرداخت)'], credit_short: ['Credit', 'قرض'],
    received: ['Cash received', 'پول دریافتی'], change: ['Change', 'باقی پول'], complete: ['Complete order', 'تکمیل سفارش'],
    hold: ['Hold', 'نگه‌داشتن'], held_orders: ['Held orders', 'سفارش‌های نگه‌داشته'], resume: ['Resume', 'ادامه'],
    clear_order: ['Clear order', 'پاک کردن سفارش'], review_order: ['Review order', 'دیدن سفارش'], order_held: ['Order held', 'سفارش نگه داشته شد'],
    today_so_far: ['Today so far', 'تا حالا امروز'], out: ['Out', 'تمام'], left: ['{n} left', '{n} باقی'], check: ['Check', 'بررسی'],
    nothing_matches: ['Nothing matches', 'چیزی پیدا نشد'], err_credit_needs_customer: ['Choose a customer to sell on credit.', 'برای فروش قرضی، مشتری را انتخاب کنید.'],
    err_empty: ['Add at least one item.', 'حداقل یک جنس اضافه کنید.'], err_item_gone: ['An item in this order is no longer on the menu.', 'یکی از جنس‌ها دیگر در منو نیست.'],
    order_done: ['Order {n} done', 'سفارش {n} تکمیل شد'], next_order: ['Next order', 'سفارش بعدی'],
    print_receipt: ['Print receipt', 'چاپ رسید'], copy_text: ['Copy as text', 'کاپی متن'],
    // orders
    orders_title: ['Orders', 'سفارش‌ها'], no_orders_day: ['No orders on this day', 'در این روز سفارشی نیست'],
    no_orders_hint: ['Orders you complete on the Sell screen show up here.', 'سفارش‌هایی که در بخش فروش تکمیل می‌کنید اینجا نمایش داده می‌شوند.'],
    void_order: ['Void order', 'باطل کردن سفارش'], void_reason: ['Why is it voided?', 'دلیل باطل کردن؟'], voided: ['Voided', 'باطل شد'],
    order_voided: ['Order voided. Stock went back.', 'سفارش باطل شد. مواد دوباره به گدام برگشت.'], find_order: ['Find order number, table or item', 'جستجوی شماره سفارش، میز یا جنس'],
    // reports
    reports_title: ['Sales reports', 'گزارش فروش'], r_day: ['Day', 'روز'], r_month: ['Month', 'ماه'], r_year: ['Year', 'سال'],
    net_sales: ['Sales', 'فروش'], orders: ['Orders', 'سفارش‌ها'], avg_order: ['Average order', 'اوسط سفارش'], items_sold: ['Items sold', 'جنس فروخته شده'],
    profit: ['Profit', 'مفاد'], expenses: ['Expenses', 'مصارف'], withdrawals: ['Withdrawals', 'برداشتی‌ها'], cogs: ['Ingredient cost', 'قیمت مواد'],
    discounts: ['Discounts', 'تخفیف‌ها'], voids: ['Voided', 'باطل‌شده'], waste: ['Waste', 'ضایعات'], gross_sales: ['Sales before discounts', 'فروش قبل از تخفیف'],
    credit_sales: ['Sold on credit', 'فروش قرضی'], credit_collected: ['Credit collected', 'قرض وصول‌شده'],
    vs_prev: ['vs previous', 'نسبت به قبلی'], sales_by_hour: ['Sales by hour', 'فروش به اساس ساعت'], sales_by_day: ['Sales by day', 'فروش روزانه'],
    sales_by_month: ['Sales by month', 'فروش ماهانه'], best_sellers: ['Best sellers', 'پرفروش‌ترین‌ها'], by_payment: ['By payment', 'به اساس پرداخت'],
    by_category: ['By category', 'به اساس دسته'], by_service: ['Dine in or takeaway', 'داخل یا بیرون‌بر'], money_summary: ['Money', 'حساب پول'],
    profit_hint: ['Profit = sales − ingredient cost − expenses − waste. Withdrawals are not expenses.', 'مفاد = فروش − قیمت مواد − مصارف − ضایعات. برداشتی‌ها مصرف حساب نمی‌شوند.'],
    cost_hint: ['Set ingredient costs on the Stock screen to see real profit.', 'برای دیدن مفاد واقعی، قیمت مواد را در بخش گدام وارد کنید.'],
    export_csv: ['Export CSV', 'خروجی CSV'], print_report: ['Print report', 'چاپ گزارش'], sold: ['sold', 'فروخته'],
    // money
    money_title: ['Money', 'حساب و کتاب'], tab_expenses: ['Expenses', 'مصارف'], tab_withdrawals: ['Withdrawals', 'برداشتی‌ها'], tab_close: ['Close the day', 'بستن روز'],
    add_expense: ['Add expense', 'ثبت مصرف'], add_withdrawal: ['Add withdrawal', 'ثبت برداشت'], category: ['Category', 'دسته'],
    paid_from: ['Paid from', 'پرداخت از'], from_cash: ['Cash drawer', 'دخل (نقد)'], from_bank: ['Bank / other', 'بانک / دیگر'],
    person: ['Who took it', 'چه کسی برداشت'], reason: ['Reason', 'دلیل'], this_month: ['This month', 'این ماه'],
    withdraw_hint: ['Money taken out of the drawer by the owner, partners or staff (advances). Not counted as an expense.', 'پولی که مالک، شریک یا کارمندان (پیش‌پرداخت) از دخل برداشته‌اند. مصرف حساب نمی‌شود.'],
    opening_cash: ['Cash at start of day', 'پول دخل در شروع روز'], cash_sales: ['Cash sales', 'فروش نقدی'], cash_in: ['Credit paid in cash', 'قرض وصول نقدی'],
    cash_exp: ['Cash expenses', 'مصارف نقدی'], expected: ['Should be in the drawer', 'باید در دخل باشد'], counted: ['Counted in the drawer', 'شمارش دخل'],
    difference: ['Difference', 'تفاوت'], close_day_btn: ['Close the day', 'بستن روز'], day_closed: ['Day closed', 'روز بسته شد'],
    closes_history: ['Past closings', 'روزهای بسته‌شده'], over: ['over', 'اضافه'], short: ['short', 'کم'], exact: ['exact', 'درست'],
    no_expenses: ['No expenses recorded', 'هیچ مصرفی ثبت نشده'], no_withdrawals: ['No withdrawals recorded', 'هیچ برداشتی ثبت نشده'],
    // customers
    customers_title: ['Customers', 'مشتریان'], add_customer: ['Add customer', 'مشتری جدید'], owes: ['Owes', 'قرضدار'], points: ['Points', 'امتیاز'],
    owed_total: ['Total owed to you', 'مجموع قرض مشتریان'], receive_payment: ['Receive payment', 'دریافت پول'], payment_saved: ['Payment saved', 'پرداخت ثبت شد'],
    no_customers: ['No customers yet', 'هنوز مشتری ثبت نشده'], no_customers_hint: ['Add regulars to track what they owe and give loyalty points.', 'مشتریان دایمی را اضافه کنید تا قرض و امتیازشان را ببینید.'],
    history: ['History', 'تاریخچه'], visits: ['Visits', 'مراجعه'], owing_only: ['Owing money', 'قرضدارها'], credit_limit_note: ['Credit purchases and payments', 'خریدهای قرضی و پرداخت‌ها'],
    paid_amount: ['Paid', 'پرداخت'],
    // menu
    menu_title: ['Menu and recipes', 'منو و دستور تهیه'], add_item: ['Add item', 'جنس جدید'], price: ['Price', 'قیمت'], cost: ['Cost', 'قیمت تمام شد'],
    margin: ['Margin', 'مفاد'], recipe: ['Recipe for one', 'دستور برای یک دانه'], no_recipe: ['No recipe', 'بدون دستور'],
    enough_for: ['enough for {n}', 'کافی برای {n}'], cant_make: ["Can't make now", 'فعلاً ممکن نیست'], hidden: ['Hidden', 'پنهان'],
    name_fa: ['Name in Dari', 'نام به دری'], name_en: ['Name in English', 'نام به انگلیسی'], show_on_sell: ['Show on the Sell screen', 'نمایش در صفحه فروش'],
    mark_check: ['Mark “Check” (name or price unsure)', 'علامت «بررسی» (نام یا قیمت مطمئن نیست)'], colour: ['Colour of the drawing', 'رنگ تصویر'],
    add_ingredient: ['Add ingredient', 'افزودن ماده'], new_category: ['New category', 'دسته جدید'], manual_cost: ['Cost (leave 0 to use recipe)', 'قیمت تمام شد (۰ = از دستور)'],
    check_banner: ['{n} items came from the handwritten hot drinks board, which was hard to read. Open each one marked Check and correct it.', '{n} جنس از تخته دست‌نویس نوشیدنی‌های گرم گرفته شده که خوانا نبود. هر کدام که علامت «بررسی» دارد را باز و درست کنید.'],
    // stock
    stock_title: ['Stock', 'گدام'], in_stock: ['In stock', 'موجودی'], reorder_at: ['Reorder at', 'سفارش دوباره در'], unit: ['Unit', 'واحد'],
    cost_per: ['Cost per {u}', 'قیمت هر {u}'], supplier: ['Supplier', 'فروشنده'], ok: ['Fine', 'خوب'], low: ['Low', 'کم'],
    low_or_out: ['Low or out', 'کم یا تمام'], receive: ['Received', 'دریافت شد'], waste_btn: ['Waste', 'ضایع'], count_btn: ['Count', 'شمارش'],
    sample_stock: ['These amounts are examples. Count your shelves and set each one.', 'این مقدارها نمونه هستند. موجودی خود را بشمارید و هر کدام را درست کنید.'],
    counted_all: ["I've counted everything", 'همه را شمردم'], record_expense: ['Also record as an expense', 'به عنوان مصرف هم ثبت شود'],
    stock_moves: ['Stock moves', 'حرکت گدام'], move_receive: ['Received', 'دریافت'], move_waste: ['Waste', 'ضایع'], move_count: ['Count', 'شمارش'],
    how_much: ['How much?', 'چقدر؟'], stock_value: ['Stock worth {v}', 'ارزش گدام {v}'], used_in: ['Used in', 'استفاده در'],
    // buy / make
    buy_title: ['Buy', 'خرید'], running_low: ['Running low', 'رو به تمام شدن'], shopping_list: ['Shopping list', 'لیست خرید'],
    to_list: ['To list', 'به لیست'], copy_list: ['Copy list', 'کاپی لیست'], clear_bought: ['Clear bought', 'پاک کردن خریده‌شده‌ها'],
    all_good: ['Everything is above its reorder level.', 'همه چیز بالاتر از حد سفارش است.'], list_empty: ['The list is empty', 'لیست خالی است'],
    make_title: ['Make', 'تهیه'], can_we_make: ['Can we make it?', 'آیا می‌توانیم بسازیم؟'], needs: ['Needs', 'لازم'], short_by: ['Short by', 'کمبود'],
    add_missing: ['Add {n} missing to shopping list', '{n} کمبود را به لیست خرید اضافه کن'], enough_all: ['You have enough of everything', 'از همه چیز کافی دارید'],
    prep_list: ['Prep list', 'لیست آماده‌سازی'], clear_done: ['Clear done', 'پاک کردن انجام‌شده‌ها'], choose_item: ['Choose an item', 'انتخاب جنس'],
    how_many: ['How many', 'چند دانه'],
    // settings
    settings_title: ['Settings', 'تنظیمات'], language: ['Language', 'زبان'], calendar: ['Calendar', 'تقویم'], hijri: ['Solar Hijri (Afghan)', 'هجری شمسی'],
    gregorian: ['Gregorian', 'میلادی'], digits: ['Numbers', 'اعداد'], digits_fa: ['Persian ۱۲۳', 'فارسی ۱۲۳'], digits_en: ['Western 123', 'انگلیسی 123'],
    theme: ['Look', 'ظاهر'], theme_glass: ['Clear glass', 'شیشه‌ای'], theme_auto: ['Match device', 'مطابق دستگاه'], theme_dark: ['Dark', 'تاریک'], theme_light: ['Light', 'روشن'],
    shop_info: ['Shop and receipt', 'معلومات کافه و رسید'], shop_name: ['Shop name', 'نام کافه'], tagline: ['Tagline', 'شعار'], address: ['Address', 'آدرس'],
    receipt_footer: ['Receipt footer', 'پایین رسید'], paper: ['Receipt paper', 'کاغذ رسید'], silent_print: ['Print straight to the printer (no dialog)', 'چاپ مستقیم بدون پنجره'],
    tax_rate: ['Tax %', 'فیصدی مالیات'], loyalty: ['Loyalty points', 'امتیاز مشتری'], points_per_100: ['Points per 100 spent', 'امتیاز برای هر ۱۰۰'],
    point_value: ['One point is worth', 'ارزش هر امتیاز'], owner_pin: ['Owner PIN', 'رمز مالک'],
    pin_hint: ['Locks Reports, Money, Settings and voiding orders. Leave empty for no lock.', 'گزارش، حساب، تنظیمات و باطل کردن سفارش را قفل می‌کند. خالی بگذارید تا قفل نباشد.'],
    data: ['Your data', 'معلومات شما'], backup: ['Save a backup', 'ذخیره پشتیبان'], restore: ['Restore from backup', 'بازگرداندن از پشتیبان'],
    backup_hint: ['Everything is stored on this device only. Backups, restoring and Excel exports are on the Backup screen.', 'همه معلومات فقط روی این دستگاه است. پشتیبان، بازگرداندن و خروجی اکسل در بخش پشتیبان است.'],
    auto_backup: ['The Windows app also saves a backup every day in Documents › Senso Bar Backups.', 'برنامه ویندوز هر روز یک پشتیبان در Documents › Senso Bar Backups ذخیره می‌کند.'],
    restore_warn: ['This replaces everything on this device with the backup.', 'این کار همه معلومات این دستگاه را با پشتیبان عوض می‌کند.'],
    restored: ['Backup restored', 'پشتیبان بازگردانده شد'], not_backup: ["That file isn't a Senso backup.", 'این فایل پشتیبان سنسو نیست.'],
    currency: ['Currency sign', 'نشان پول'], pay_methods: ['Payment methods', 'روش‌های پرداخت'], reset_all: ['Erase all data', 'پاک کردن همه معلومات'],
    erase_warn: ['Deletes every order, customer and record on this device and starts again with the menu.', 'همه سفارش‌ها، مشتریان و ثبت‌ها را از این دستگاه پاک کرده و از نو با منو شروع می‌کند.'],
    enter_pin: ['Enter the owner PIN', 'رمز مالک را وارد کنید'], wrong_pin: ['Wrong PIN', 'رمز اشتباه است'], unlock: ['Unlock', 'باز کردن'],
    lock_now: ['Lock', 'قفل'], storage_fail: ["This device can't save data here. Open the app from the Windows program or the installed app.", 'این دستگاه نمی‌تواند معلومات را ذخیره کند. برنامه را از نسخه ویندوز یا برنامه نصب‌شده باز کنید.'],
    install_app: ['Install app', 'نصب برنامه'], about: ['About', 'درباره'],
    demo_title: ['Example data.', 'معلومات نمونه.'], demo_text: ['These sales, customers and expenses are made up so you can try every screen. What you do here stays in this browser and never mixes with real data.', 'این فروش‌ها، مشتریان و مصارف ساختگی هستند تا بتوانید همه بخش‌ها را امتحان کنید. هر کاری اینجا کنید فقط در همین مرورگر می‌ماند و با معلومات واقعی مخلوط نمی‌شود.'],
    demo_reset: ['Start the example over', 'شروع دوباره نمونه'], demo_real: ['Open the real app', 'باز کردن برنامه اصلی'], demo_restarted: ['Example restarted', 'نمونه از نو شروع شد'],
    nav_backup: ['Backup', 'پشتیبان'], good_morning: ['Good morning', 'صبح بخیر'], good_afternoon: ['Good afternoon', 'روز بخیر'],
    good_evening: ['Good evening', 'عصر بخیر'], good_night: ['Good night', 'شب بخیر'], popular: ['Popular', 'پرطرفدار'], exact_amt: ['Exact', 'پول دقیق'],
    saved_to: ['Saved to {w}', 'ذخیره شد در {w}'], save_failed: ["Couldn't save.", 'ذخیره نشد.'],
    backup_title: ['Backup and export', 'پشتیبان و خروجی'], backup_safe: ['Your data is stored on this device', 'معلومات شما روی همین دستگاه ذخیره است'],
    last_backup: ['Last backup', 'آخرین پشتیبان'], never: ['Never', 'هرگز'], saved_in: ['Files are saved in', 'فایل‌ها ذخیره می‌شوند در'],
    backup_now: ['Save backup now', 'همین حالا پشتیبان بگیر'], share_backup: ['Send backup', 'ارسال پشتیبان'], open_folder: ['Open folder', 'باز کردن پوشه'],
    auto_daily: ['Back up automatically every day', 'هر روز خودکار پشتیبان بگیر'], saved_backups: ['Saved backups', 'پشتیبان‌های ذخیره‌شده'],
    restore_this: ['Restore', 'بازگرداندن'], share: ['Share', 'ارسال'], no_backups: ['No backups saved yet', 'هنوز پشتیبانی ذخیره نشده'],
    exports: ['Export for Excel (CSV)', 'خروجی برای اکسل (CSV)'], exports_hint: ['Open these files in Excel or Google Sheets.', 'این فایل‌ها را در اکسل یا گوگل شیت باز کنید.'],
    exp_orders_all: ['All orders', 'همه سفارش‌ها'], exp_orders_month: ['Orders this month', 'سفارش‌های این ماه'], exp_items: ['Items sold this month', 'اجناس فروخته‌شده این ماه'],
    exp_daily: ['Daily totals this year', 'جمع روزانه امسال'], exp_expenses: ['Expenses', 'مصارف'], exp_withdrawals: ['Withdrawals', 'برداشتی‌ها'],
    exp_customers: ['Customers and credit', 'مشتریان و قرض'], exp_stock: ['Stock', 'گدام'], exp_menu: ['Menu and prices', 'منو و قیمت‌ها'],
    web_backup_hint: ['In the browser, backups go to your Downloads folder. Keep a copy on a flash drive.', 'در مرورگر، پشتیبان به پوشه Downloads می‌رود. یک کاپی روی فلش نگه دارید.'],
    android_share_hint: ['Send a copy to WhatsApp, Telegram, Google Drive or your computer.', 'یک کاپی به واتس‌اپ، تلگرام، گوگل درایو یا کمپیوتر بفرستید.'],
    data_counts: ['{o} orders · {c} customers · {m} menu items', '{o} سفارش · {c} مشتری · {m} جنس'],
    choose_photo: ['Choose photo', 'انتخاب عکس'], remove_photo: ['Remove photo', 'حذف عکس'],
    // backup folder and restore (v2.2)
    backup_folder: ['Where backups are saved', 'جای ذخیره پشتیبان'], choose_folder: ['Choose folder', 'انتخاب پوشه'],
    default_folder: ['Use the default folder', 'پوشه پیش‌فرض'], folder_chosen: ['Folder you chose', 'پوشه انتخابی شما'], folder_default: ['Default folder', 'پوشه پیش‌فرض'],
    folder_hint: ['Choose a flash drive, memory card or another drive, so a copy is safe even if this device breaks. Daily backups, your own backups and exports all go there.', 'یک فلش، کارت حافظه یا درایو دیگر انتخاب کنید تا اگر این دستگاه خراب شد هم کاپی بماند. پشتیبان روزانه، پشتیبان دستی و خروجی‌ها همه آنجا ذخیره می‌شوند.'],
    folder_set: ['Backups now go to {w}', 'پشتیبان‌ها حالا در {w} ذخیره می‌شوند'],
    folder_missing: ["The folder you chose isn't there (is the flash drive plugged in?). Saving in the default folder until it's back.", 'پوشه انتخابی پیدا نشد (فلش وصل است؟). تا وقتی برگردد، در پوشه پیش‌فرض ذخیره می‌شود.'],
    folder_web: ['In the browser, files go to your Downloads folder. The Windows and Android apps let you choose a folder.', 'در مرورگر، فایل‌ها به پوشه Downloads می‌روند. در برنامه ویندوز و اندروید می‌توانید پوشه انتخاب کنید.'],
    folder_failed: ["Can't save in that folder. Choose another one.", 'در این پوشه ذخیره نمی‌شود. پوشه دیگری انتخاب کنید.'],
    save_copy: ['Save a copy to…', 'ذخیره کاپی در…'], restore_file: ['Restore from a file…', 'بازگرداندن از فایل…'],
    restore_card: ['Bring back a backup', 'بازگرداندن پشتیبان'],
    restore_hint: ['Choose a backup file from this device, a flash drive, WhatsApp or Telegram downloads. You see what is in it before anything changes.', 'یک فایل پشتیبان از این دستگاه، فلش، یا دانلودهای واتس‌اپ و تلگرام انتخاب کنید. پیش از هر تغییر، محتوای آن را می‌بینید.'],
    restore_title: ['Restore this backup?', 'این پشتیبان بازگردانده شود؟'], bk_made: ['Backup made', 'زمان پشتیبان'],
    in_backup: ['In the backup', 'در پشتیبان'], on_device: ['On this device now', 'الان روی دستگاه'], last_sale: ['Last sale', 'آخرین فروش'],
    same_data: ['This backup has the same sales as this device has now, so restoring it changes little.', 'این پشتیبان همان فروش‌های فعلی دستگاه را دارد، پس بازگرداندن آن تغییر زیادی نمی‌دهد.'],
    safety_note: ['Your current data is saved as a safety copy first, so you can go back.', 'اول معلومات فعلی به عنوان کاپی احتیاطی ذخیره می‌شود تا بتوانید برگردید.'],
    safety_note_web: ['Everything on this device is replaced. Save a backup first if you may need today’s data.', 'همه معلومات این دستگاه عوض می‌شود. اگر معلومات امروز را لازم دارید، اول پشتیبان بگیرید.'],
    restore_go: ['Restore this backup', 'بازگرداندن این پشتیبان'], restore_anyway: ['Restore without a safety copy', 'بازگرداندن بدون کاپی احتیاطی'],
    safety_failed: ["Couldn't save a safety copy, so nothing changed yet.", 'کاپی احتیاطی ذخیره نشد، پس هنوز چیزی تغییر نکرد.'],
    restored_n: ['Backup restored: {o} orders, {c} customers', 'پشتیبان بازگردانده شد: {o} سفارش، {c} مشتری'],
    restore_failed: ["Couldn't restore: ", 'بازگردانده نشد: '], reading: ['Reading…', 'در حال خواندن…'],
    kind_auto: ['Daily', 'روزانه'], kind_manual: ['Yours', 'دستی'], kind_safety: ['Safety copy', 'کاپی احتیاطی'],
    // receipt editor (v2.2)
    nav_receipt: ['Receipt design', 'طرح رسید'], rc_sub: ['Choose a design, then show, hide, move and restyle each part. Every change is saved straight away.', 'یک طرح انتخاب کنید، بعد هر بخش را نشان دهید، پنهان کنید، جابجا کنید و تغییر دهید. هر تغییر فوراً ذخیره می‌شود.'],
    rc_open: ['Design the receipt', 'طراحی رسید'], rc_card_hint: ['Six designs, fonts, sizes, your own text and logo.', 'شش طرح، فونت، اندازه، متن و نشان خودتان.'],
    rc_designs: ['Design', 'طرح'], rc_whole: ['Whole receipt', 'کل رسید'], rc_parts: ['Parts of the receipt', 'بخش‌های رسید'], rc_add: ['Add', 'افزودن'],
    rc_body_font: ['Text font', 'فونت متن'], rc_head_font: ['Heading font', 'فونت عنوان'], rc_en_font: ['English font', 'فونت انگلیسی'],
    rc_size: ['Text size', 'اندازه متن'], rc_lh: ['Line spacing', 'فاصله سطرها'], rc_lang: ['Language on the receipt', 'زبان رسید'],
    rc_both: ['Dari and English', 'دری و انگلیسی'], rc_fa_only: ['Dari', 'دری'], rc_en_only: ['English', 'انگلیسی'], rc_default: ['As the design', 'مطابق طرح'],
    rc_align: ['Position', 'جای متن'], al_right: ['Right', 'راست'], al_center: ['Centre', 'وسط'], al_left: ['Left', 'چپ'],
    rc_part_size: ['Size', 'اندازه'], rc_bold: ['Bold', 'پررنگ'], rc_font: ['Font', 'فونت'], rc_show_en: ['English name under each item', 'نام انگلیسی زیر هر جنس'],
    rc_show_unit: ['Quantity × price', 'تعداد × قیمت'], rc_line_style: ['Line style', 'نوع خط'], rc_height: ['Height', 'ارتفاع'], rc_width: ['Width', 'عرض'],
    rc_pic_choose: ['Choose a picture', 'انتخاب عکس'], rc_pic_hint: ['A logo or stamp works best. It prints in black and white.', 'نشان یا مهر بهتر است. سیاه و سفید چاپ می‌شود.'],
    rc_text: ['Text', 'متن'], rc_text_ph: ['For example: Free Wi‑Fi: senso2026', 'مثلاً: وای‌فای رایگان: senso2026'],
    rc_up: ['Move up', 'بالا'], rc_down: ['Move down', 'پایین'], rc_show: ['Show or hide', 'نمایش یا پنهان'], rc_more: ['Options', 'تنظیمات'],
    rc_reset: ['Start the receipt over', 'شروع دوباره رسید'], rc_reset_hint: ['Puts every part back in its place and removes your extra parts.', 'همه بخش‌ها را سر جایشان برمی‌گرداند و بخش‌های اضافه را حذف می‌کند.'],
    rc_test: ['Print a test receipt', 'چاپ رسید آزمایشی'], rc_prev_last: ['Your last order', 'آخرین سفارش شما'], rc_prev_sample: ['Sample order', 'سفارش نمونه'],
    blk_logo: ['Shop name', 'نام کافه'], blk_tagline: ['Tagline', 'شعار'], blk_contact: ['Phone and Instagram', 'تلفن و اینستاگرام'], blk_address: ['Address', 'آدرس'],
    blk_order: ['Order, table and time', 'سفارش، میز و ساعت'], blk_customer: ['Customer', 'مشتری'], blk_items: ['Items', 'اجناس'], blk_totals: ['Total', 'جمع کل'],
    blk_payment: ['Payment and change', 'پرداخت و باقی'], blk_loyalty: ['Points and credit', 'امتیاز و قرض'], blk_note: ['Order note', 'یادداشت سفارش'],
    blk_footer: ['Thank-you line', 'سطر تشکر'], blk_text: ['Your text', 'متن شما'], blk_divider: ['Line', 'خط'], blk_spacer: ['Space', 'فاصله'], blk_image: ['Picture or logo', 'عکس یا نشان'],
    dv_line: ['Line', 'ساده'], dv_double: ['Double', 'دوخطه'], dv_dashed: ['Dashed', 'خط‌چین'], dv_dotted: ['Dotted', 'نقطه‌چین'], dv_ornament: ['Ornament', 'تزئینی'],
    dv_star: ['Star', 'ستاره'], dv_zigzag: ['Zigzag', 'زیگزاگ'], dv_scissors: ['Scissors', 'قیچی'],
    unknown_date: ['Date unknown', 'تاریخ نامعلوم'],
  };
  const I = { lang: 'fa', digits: 'fa' };
  I.t = (k, vars) => {
    const e = S[k]; let s = e ? e[I.lang === 'fa' ? 1 : 0] : k;
    if (s.includes('|')) s = s.split('|')[vars && vars.c === 1 ? 0 : 1];
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.split(`{${a}}`).join(b);
    return s;
  };
  I.pick = o => (o ? (I.lang === 'fa' ? (o.fa || o.en || o.name) : (o.en || o.fa || o.name)) : '');
  let nf = null, nf2 = null;
  I.setup = (lang, digits) => {
    I.lang = lang; I.digits = digits;
    const loc = digits === 'fa' ? 'fa-AF' : 'en-US';
    nf = new Intl.NumberFormat(loc, { maximumFractionDigits: 0 });
    nf2 = new Intl.NumberFormat(loc, { maximumFractionDigits: 2 });
  };
  I.n = v => nf.format(Math.round(+v || 0));
  I.q = v => nf2.format(Math.round((+v || 0) * 100) / 100);
  I.d = s => (I.digits === 'fa' ? String(s).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(s));
  I.setup('fa', 'fa');
  root.SensoI18n = I;
})(window);
