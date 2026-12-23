/* Account, shop management, stock, admin and maintenance screens.
 *
 * They are kept out of index.html so that visitors and search engines reading the public pages meet only
 * public content (owner 2026-12-24). The markup is mounted while the app starts, so every handler binds as
 * before; boot() then takes it out again for guests. Signing in, or opening one of these pages, puts it back.
 * Look an element up with HoutlyPrivate.byId(): it also finds elements that are out of the page.
 */
(function () {
  const PARTS = {
    'views': { group: 'account', html: String.raw`
    <!-- 4. PROFILE VIEW -->
    <section class="view" id="view-profile">
      <div class="shell account-shell py-6 sm:py-8">
        <!-- Account (Note.md 13.21): profile and menu on the left, the open section on the right; phones stack them. -->
        <div class="hs-acc">
          <aside class="hs-acc-side">
            <section class="hs-acc-who">
              <div class="acc-avatar-wrap">
                <div aria-label="រូបប្រវត្តិរូប" class="account-avatar acc-avatar" id="profileAvatar" role="img"></div>
                <label class="acc-avatar-cam" id="avatarCam" aria-label="ប្ដូររូបប្រវត្តិរូប">
                  <input accept="image/jpeg,image/png,image/webp" class="hidden" id="avatarUpload" type="file" />
                </label>
              </div>
              <div class="hs-acc-name">
                <h2 id="profileHeadingName">គណនីអ្នកប្រើប្រាស់</h2>
                <p id="profileHeadingMeta">សមាជិក Houtly</p>
                <div class="acc-badges" id="profileSellerBadge"></div>
              </div>
              <button type="button" class="hs-acc-quick" data-acc-lang aria-label="ភាសា" title="ភាសា"><span data-icon="globe" data-icon-size="21"></span></button>
              <button type="button" class="hs-acc-quick" data-acc-theme aria-label="ពណ៌វេបសាយ" title="ពណ៌វេបសាយ"><svg class="is-sun" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><svg class="is-moon" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg></button>
              <button type="button" class="hs-acc-edit" id="profileEditBtn" data-open-profile-modal="profileInfoModal"><span data-icon="pencil" data-icon-size="16"></span><span id="profileEditLabel">កែប្រវត្តិរូប</span></button>
            </section>
            <nav class="hs-acc-nav" aria-label="ម៉ឺនុយគណនី">
              <button type="button" class="hs-acc-first" data-profile-tab="overview"><span data-icon="home" data-icon-size="21"></span><span>ទិដ្ឋភាពទូទៅ</span></button>
              <button type="button" class="hs-admin-only hs-acc-pc" data-acc-admin="products"><span data-icon="package" data-icon-size="21"></span><span>គ្រប់គ្រងទំនិញ</span></button>
              <button type="button" class="hs-admin-only hs-acc-pc" data-acc-admin="settings"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg><span>ការកំណត់</span></button>
              <button type="button" class="hs-admin-only hs-acc-pc" data-acc-admin=""><span data-icon="settings" data-icon-size="21"></span><span>ផ្ទាំងអ្នកគ្រប់គ្រង</span></button>
              <button type="button" class="hs-buyer-only" data-profile-tab="history"><span data-icon="package" data-icon-size="21"></span><span>បញ្ជាទិញ</span><b class="hs-acc-n" id="accOrdersBadge" hidden></b></button>
              <button type="button" class="hs-buyer-only" data-profile-tab="saved"><span data-icon="heart" data-icon-size="21"></span><span>រក្សាទុក</span><b class="hs-acc-n" id="accSavedBadge" hidden></b></button>
              <button type="button" class="hs-buyer-only" data-open-viewed><span data-icon="clock" data-icon-size="21"></span><span>បានមើល</span></button>
              <button type="button" class="hs-buyer-only" data-profile-tab="addresses"><span data-icon="pin" data-icon-size="21"></span><span>អាសយដ្ឋាន</span></button>
              <button type="button" class="hs-buyer-only" data-profile-tab="reviews"><span data-icon="star" data-icon-size="21"></span><span>ត្រូវវាយតម្លៃ</span><b class="hs-acc-n" id="accReviewBadge" hidden></b></button>
              <button type="button" class="hs-acc-phone" id="accBellBtn"><span data-icon="bell" data-icon-size="21"></span><span>ការជូនដំណឹង</span><i class="hs-acc-dot" aria-hidden="true"></i></button>
              <button type="button" class="hs-acc-phone" data-acc-telegram><span data-icon="send" data-icon-size="21"></span><span>Telegram</span></button>
              <hr>
              <button type="button" data-open-profile-modal="telegramSecurityModal"><span data-icon="shield" data-icon-size="21"></span><span>សុវត្ថិភាព</span></button>
              <button type="button" class="hs-buyer-only" data-support-chat><span data-icon="chat" data-icon-size="21"></span><span>ឆាតជាមួយអ្នកលក់</span></button>
              <button type="button" class="hs-acc-pc" data-open-rules><span data-icon="help" data-icon-size="21"></span><span>ច្បាប់ការប្រើប្រាស់</span></button>
              <button type="button" class="hs-acc-out" data-action="logout"><span data-icon="logout" data-icon-size="21"></span><span>ចាកចេញ</span></button>
            </nav>
            <div class="hs-prefs">
              <div class="hs-pref" role="group" aria-label="ភាសា"><span>ភាសា</span><div><button type="button" data-pref-lang="km" data-user-content>ខ្មែរ</button><button type="button" data-pref-lang="en" data-user-content>English</button><button type="button" data-pref-lang="zh-CN" data-user-content>中文</button></div></div>
              <div class="hs-pref" role="group" aria-label="ពណ៌វេបសាយ"><span>ពណ៌វេបសាយ</span><div><button type="button" data-pref-theme="colorful"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><span>ភ្លឺ</span></button><button type="button" data-pref-theme="dark"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg><span>ងងឹត</span></button></div></div>
            </div>
          </aside>
          <div class="hs-acc-main">
            <section class="hs-acc-home hs-acc-admin hs-admin-only" aria-labelledby="accAdminTitle">
              <h3 id="accAdminTitle">គ្រប់គ្រងហាង</h3>
              <div class="hs-acc-tools">
                <button type="button" data-acc-post="skin"><span data-icon="laptop" data-icon-size="25"></span><span>ផុសស្កុត</span></button>
                <button type="button" data-acc-post="product"><span data-icon="package" data-icon-size="25"></span><span>ផុសផលិតផល</span></button>
                <button type="button" data-team-stock hidden><span data-icon="archive" data-icon-size="25"></span><span>គ្រប់គ្រងស្តុក</span></button>
                <button type="button" data-acc-admin="products"><span data-icon="layers" data-icon-size="25"></span><span>គ្រប់គ្រងទំនិញ</span></button>
                <button type="button" data-acc-admin="settings"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg><span>ការកំណត់</span></button>
                <button type="button" data-acc-admin><span data-icon="settings" data-icon-size="25"></span><span>ផ្ទាំងអ្នកគ្រប់គ្រង</span></button>
              </div>
            </section>
            <section class="hs-acc-home hs-buyer-only" id="accLive" aria-live="polite" hidden></section>
            <section class="hs-acc-home hs-buyer-only" id="accRecent" hidden></section>
            <div class="hs-acc-home hs-acc-two">
              <section class="hs-acc-tgbox"><h3>Telegram</h3><div class="acc-tg" id="accOrderBot" hidden></div></section>
              <section class="hs-buyer-only"><h3>ដឹកទៅ</h3><div id="accAddress"><div class="skeleton hs-acc-row-sk" aria-hidden="true"></div></div></section>
            </div>
            <section class="hs-acc-home hs-acc-feed-wrap hs-buyer-only" aria-labelledby="accFeedTitle">
              <h3 id="accFeedTitle">សម្រាប់អ្នក</h3>
              <div class="hs-acc-feed" id="accFeed"></div>
            </section>
            <section class="acc-panel">
              <div class="acc-panel-head">
                <button type="button" class="acc-back" data-profile-tab="overview" aria-label="ត្រឡប់ក្រោយ"><span data-icon="arrow" data-icon-size="18"></span></button>
                <h3 id="accountSectionTitle">ទិដ្ឋភាពទូទៅ</h3>
                <span class="acc-panel-count" id="profileActivityCount"></span>
              </div>
              <div class="acc-panel-body" id="profileTabContent"></div>
            </section>
          </div>
          <dialog class="hs-acc-sheet" id="accSheet" aria-labelledby="accSheetTitle">
            <div class="hs-acc-sheet-head"><h3 id="accSheetTitle"></h3><button type="button" data-acc-sheet-close aria-label="បិទ"><span data-icon="x" data-icon-size="20"></span></button></div>
            <div class="hs-acc-sheet-body" id="accSheetBody"></div>
          </dialog>
        </div>

          <dialog id="profileInfoModal" class="m-auto max-h-[88vh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-3xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60">
            <div class="p-5 sm:p-6">
              <div class="mb-5 flex items-center justify-between gap-3">
                <span></span>
                <button type="button" data-close-profile-modal="profileInfoModal" aria-label="បិទ" class="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><span data-icon="x" data-icon-size="16"></span></button>
              </div>
                          <div class="mb-5 flex items-center justify-between gap-3">
              <div>
                <p class="text-[9px] font-bold tracking-wider theme-accent-text">PERSONAL INFORMATION</p>
                <h3 class="mt-1 text-base font-bold">ព័ត៌មានផ្ទាល់ខ្លួន</h3>
              </div>
              <span class="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-semibold text-slate-500">កែប្រែបាន</span>
            </div>
            <div class="acc-cover-edit" data-personal-only>
              <div class="cover acc-cover-preview" aria-label="រូបគម្រប"></div>
              <label class="acc-cover-button">
                <span id="coverCam"></span> ប្ដូររូបគម្រប
                <input accept="image/jpeg,image/png,image/webp" class="hidden" id="coverUpload" type="file" />
              </label>
            </div>
            <form class="space-y-3" id="profileForm">
              <label class="block" data-personal-only><span class="label">ឈ្មោះពេញ</span><input class="field" id="profileName" maxlength="60" required /></label>
              <label class="block"><span class="label">លេខទូរស័ព្ទ</span><input class="field" id="profilePhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="012 345 678" /></label>
              <label class="block"><span class="label">ទីតាំង / ខេត្ត</span>
                <select class="field" id="profileLocation">
                  <option>ភ្នំពេញ</option><option>សៀមរាប</option><option>បាត់ដំបង</option><option>ព្រះសីហនុ</option>
                  <option>កំពង់ចាម</option><option>កំពត</option><option>តាកែវ</option><option>កណ្តាល</option><option>ផ្សេងៗ</option>
                </select>
              </label>
              <label class="block" data-personal-only><span class="label">អំពីខ្ញុំ</span><textarea class="field min-h-[90px]" id="profileBio" maxlength="250" placeholder="សរសេរព័ត៌មានខ្លីៗអំពីខ្លួនអ្នក..."></textarea></label>
              <button type="submit" class="brand-gradient w-full rounded-full py-3 text-[11px] font-bold text-white">រក្សាទុកការកែប្រែ</button>
            </form>
            </div>
          </dialog>

          <dialog id="telegramSecurityModal" class="m-auto max-h-[88vh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-3xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60">
            <div class="p-5 sm:p-6">
              <div class="mb-5 flex items-center justify-between gap-3">
                <span></span>
                <button type="button" data-close-profile-modal="telegramSecurityModal" aria-label="បិទ" class="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600"><span data-icon="x" data-icon-size="16"></span></button>
              </div>
                          <!-- Telegram Account Security -->
            <div class="mt-6 border-t border-slate-100 pt-5" id="accSecurityBody">
              <p class="text-[9px] font-bold tracking-wider theme-accent-text">ACCOUNT SECURITY</p>
              <h3 class="mt-1 text-base font-bold">ភ្ជាប់ Telegram និងប្ដូរពាក្យសម្ងាត់</h3>

              <div class="mt-4 rounded-2xl border theme-border-color theme-surface-soft-bg p-4">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <b class="text-[11px]" id="telegramLoginLinkStatus">Telegram Login មិនទាន់ភ្ជាប់</b>
                    <p class="mt-1 text-[9px] text-slate-500" id="telegramLoginLinkHint">ភ្ជាប់ Telegram ID ដើម្បីចូលគណនី Houtly នៅពេលក្រោយ។</p>
                  </div>
                  <span class="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold theme-accent-text">LOGIN</span>
                </div>
                <div class="mt-3 flex justify-center" id="telegramProfileWidgetWrap"><div id="telegramProfileWidget"></div></div>
              </div>

              <div class="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <b class="text-[11px]" id="telegramAccountStatus">Telegram បូតមិនទាន់ភ្ជាប់</b>
                    <p class="mt-1 text-[9px] text-slate-400" id="telegramAccountHint">ភ្ជាប់បូត Chat ដើម្បីទទួល OTP និងសារសុវត្ថិភាព។</p>
                  </div>
                  <button class="rounded-full bg-sky-600 px-4 py-2 text-[10px] font-bold text-white" id="connectTelegramBtn" type="button">Connect Bot</button>
                </div>
                <a class="mt-3 hidden block rounded-xl border border-sky-200 bg-white px-3 py-2 text-center text-[10px] font-bold text-sky-700" id="telegramConnectLink" target="_blank" rel="noopener noreferrer">បើក Telegram បូតដើម្បីចុច Start</a>
                <button class="mt-2 hidden text-[10px] font-bold theme-accent-text" id="refreshTelegramStatusBtn" type="button">ពិនិត្យស្ថានភាពឡើងវិញ</button>
              </div>

              <form class="mt-4 space-y-3" id="telegramPasswordForm">
                <button class="w-full rounded-full border theme-border-color theme-surface-soft-bg py-2.5 text-[10px] font-bold theme-accent-text" id="sendTelegramOtpBtn" type="button" disabled>ផ្ញើ OTP តាម Telegram</button>
                <label class="block"><span class="label">OTP ៦ ខ្ទង់</span><input class="field" id="telegramPasswordOtp" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" placeholder="បញ្ចូលលេខកូដពី Telegram" required /></label>
                <label class="block"><span class="label">ពាក្យសម្ងាត់ថ្មី</span><input class="field" id="telegramNewPassword" type="password" autocomplete="new-password" minlength="8" maxlength="72" placeholder="យ៉ាងតិច ៨ តួអក្សរ" required /></label>
                <button class="brand-gradient w-full rounded-full py-3 text-[11px] font-bold text-white" id="changeTelegramPasswordBtn" type="submit" disabled>ផ្ទៀងផ្ទាត់ និងប្ដូរពាក្យសម្ងាត់</button>
              </form>
            </div>
            </div>
          </dialog>
      </div>
    </section>

    <!-- 5. SELLER DASHBOARD VIEW -->
    <section class="view" id="view-seller">
      <div class="shell sd-shell">
        <div class="hidden rounded-3xl border border-amber-200 bg-amber-50 p-7 text-center" id="sellerGate">
          <div class="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-amber-600" id="sellerGateIcon"></div>
          <h2 class="mt-4 text-lg font-bold">ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់ទេ</h2>
          <p class="mx-auto mt-2 max-w-lg text-[11px] leading-6 text-amber-800" id="sellerGateText">សូមដាក់ពាក្យស្នើសុំ ហើយរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យឯកសារ។</p>
          <button class="mt-4 rounded-full brand-gradient px-6 py-3 text-[11px] font-bold text-white" id="sellerGateApply">ចុះឈ្មោះអ្នកលក់</button>
        </div>

        <div id="sellerDashboardContent" class="sd sd-app">
          <!-- PC: sections grouped by category on the left -->
          <aside class="sd-side" aria-label="ម៉ឺនុយហាង">
            <div class="sd-side-shop" id="sellerSideShop"><span class="sd-sk-shop" aria-hidden="true"><i class="skeleton sd-sk-av"></i><span><i class="skeleton sd-sk-line is-w70"></i><i class="skeleton sd-sk-line is-w40"></i></span></span></div>
            <p class="sd-grp">ទូទៅ</p>
            <button type="button" class="sd-nav" data-sd-go="shop:"><span data-seller-icon="store"></span><span>ព័ត៌មានហាង</span></button>
            <button type="button" class="sd-nav" data-sd-go="posts:"><span data-seller-icon="file"></span><span>ការប្រកាស</span><b class="sd-n is-alert" data-sd-count="due" hidden></b><b class="sd-n" data-sd-post-count="all"></b></button>
            
            <p class="sd-grp">ការលក់</p>
            <button type="button" class="sd-nav" data-sd-go="orders:"><span data-seller-icon="file"></span><span>ការបញ្ជាទិញ</span><b class="sd-n is-alert" data-sd-count="orders-new" hidden></b></button>
            <p class="sd-grp">ហាង</p>
            <button type="button" class="sd-nav" id="sellerViewShop"><span data-seller-icon="store"></span><span>មើលហាង</span></button>
            <button type="button" class="sd-nav" id="sellerShareShop"><span data-seller-icon="share"></span><span>ចែករំលែកហាង</span></button>
          </aside>

          <div class="sd-main">
            <!-- phone: shop line + section tabs -->
            <div class="sd-phead" id="sellerHeadShop"><span class="sd-sk-shop" aria-hidden="true"><i class="skeleton sd-sk-av"></i><span><i class="skeleton sd-sk-line is-w70"></i><i class="skeleton sd-sk-line is-w40"></i></span></span></div>
            <nav class="sd-sec" aria-label="ផ្នែក">
              <button type="button" class="seller-tab is-active" data-seller-tab="shop"><span data-seller-icon="store"></span><span>ហាង</span></button>
              <button type="button" class="seller-tab" data-seller-tab="posts"><span data-seller-icon="package"></span><span>ការប្រកាស</span><i data-sd-count="due" hidden></i></button>
              <button type="button" class="seller-tab" data-seller-tab="orders"><span data-seller-icon="file"></span><span>បញ្ជាទិញ</span><i data-sd-count="orders-new" hidden></i></button>
            </nav>
            <!-- PC: page title + main actions -->
            <header class="sd-bar">
              <h1 id="sellerPageTitle">ព័ត៌មានហាង</h1>
              <span class="sd-bar-sp"></span>
              <button type="button" class="sd-btn-ghost" id="sellerOrdersExport" hidden><span data-seller-icon="download"></span><span>ទាញយក Excel</span></button>
              <button type="button" class="sd-btn-ghost" id="sellerBarRenew" hidden><span data-seller-icon="refresh-cw"></span><span>Renew ដែលបានជ្រើស</span></button>
              <button type="button" class="sd-btn sd-btn-main" id="addProductBtn"><span id="addProductIcon"></span><span>បន្ថែមផលិតផល</span></button>
            </header>
            <span hidden><b id="sellerOrdersCount"></b><b id="sellerOffersCount"></b></span>

            <div id="sellerVerificationNotice" class="sd-notice hidden">
              <span class="sd-notice-icon" data-seller-icon="shield"></span>
              <div class="min-w-0"><b>ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់</b><p>អ្នកអាចបន្តដាក់លក់បានធម្មតា។ ផ្ទៀងផ្ទាត់ ដើម្បីទទួលបានសញ្ញា ✓ និងការទុកចិត្តពីអ្នកទិញ។</p><small id="sellerVerificationStatus"></small></div>
              <button type="button" id="sellerVerifyNow" class="sd-link">ស្នើសុំផ្ទៀងផ្ទាត់</button>
            </div>

            <!-- shown until the dashboard data arrives -->
            <div class="sd-loading" aria-hidden="true">
              <i class="skeleton sd-sk-cover"></i>
              <div class="sd-sk-id"><i class="skeleton sd-sk-logo"></i><span><i class="skeleton sd-sk-line is-w40"></i><i class="skeleton sd-sk-line is-w30"></i></span></div>
              <div class="sd-sk-rows"><i class="skeleton"></i><i class="skeleton"></i></div>
            </div>

            <!-- «ការប្រកាស»: one tab per kind the shop really posted -->
            <nav class="sd-kinds" id="sellerKindTabs" hidden>
              <button type="button" data-seller-tab="products" data-sd-kind="product"><span>ផលិតផល</span><small id="sellerProductsCount">0</small></button>

            </nav>

            <!-- Overview -->
            <section class="seller-tab-panel sd-panel" id="sellerTabOverview" data-seller-panel="overview-unused" hidden>
              <div class="sd-kpis">
                <div class="sd-kpi"><small>កំពុងលក់</small><b id="kpiListings">0</b></div>
                <div class="sd-kpi"><small>ចំនួនអ្នកមើល</small><b id="kpiViews">0</b></div>
                <div class="sd-kpi"><small>លក់បានជោគជ័យ</small><b id="kpiSales">0</b></div>
                <div class="sd-kpi"><small>ពិន្ទុផ្កាយមធ្យម</small><b id="kpiRating">—</b></div>
                <div class="sd-kpi"><small>អ្នកតាមដាន</small><b id="kpiFollowers">0</b></div>
              </div>
              <span hidden><i id="kpiListingsIcon"></i><i id="kpiViewsIcon"></i><i id="kpiRatingIcon"></i><i id="kpiSalesIcon"></i></span>
              <div class="sd-overview">
                <div class="sd-block"><h3 class="sd-title">ត្រូវធ្វើ</h3><div id="sellerTodoList" class="sd-todo"></div></div>
                <div class="sd-block"><div class="sd-block-head"><h3 class="sd-title">ផលិតផលមានអ្នកមើលច្រើន</h3><button type="button" class="sd-link" data-sd-go="products:all">មើលទាំងអស់</button></div><div id="sellerTopProducts" class="sd-top"></div></div>
              </div>
              <div hidden><b id="inventoryTotalProducts"></b><b id="inventoryActiveProducts"></b><b id="inventoryInStockCount"></b><b id="inventoryOutOfStockCount"></b><b id="inventoryDueProducts"></b><b id="inventoryExpiredProducts"></b><span id="inventoryUnlimitedStockCount"></span><div id="inventoryAttentionList"></div></div>
            </section>

            <!-- Products -->
            <section class="seller-tab-panel sd-panel" id="sellerTabProducts" data-seller-panel="products" hidden>
              <div id="inventoryViewOverview" hidden></div>
              <div id="inventoryViewProducts">
                <nav class="sd-stabs" role="tablist">
                  <button type="button" class="seller-filter is-active" data-seller-filter="all"><span>ទាំងអស់</span><small data-filter-count="all">0</small></button>
                  <button type="button" class="seller-filter" data-seller-filter="active"><span>កំពុងលក់</span><small data-filter-count="active">0</small></button>
                  <button type="button" class="seller-filter" data-seller-filter="out"><span>អស់ស្តុក</span><small data-filter-count="out">0</small></button>
                  <button type="button" class="seller-filter" data-seller-filter="due"><span>ដល់ពេល Renew</span><small data-filter-count="due">0</small></button>
                  <button type="button" class="seller-filter" data-seller-filter="expired"><span>ផុតសុពលភាព</span><small data-filter-count="expired">0</small></button>
                  <button type="button" class="seller-filter" data-seller-filter="sold"><span>លក់រួច</span><small data-filter-count="sold">0</small></button>
                </nav>
                <div class="sd-toolbar">
                  <label class="sd-search"><span data-seller-icon="search"></span><input id="sellerProductSearch" type="search" placeholder="ស្វែងរកតាមឈ្មោះទំនិញ..." /></label>
                  <label class="sd-select"><small>ប្រភេទ៖</small><select id="sellerCategorySelect" aria-label="ប្រភេទ"></select></label>
                  <label class="sd-select"><small>តម្រៀប៖</small><select id="sellerProductSort"><option value="new">ថ្មីបំផុត</option><option value="views">អ្នកមើលច្រើន</option><option value="price-low">តម្លៃទាបទៅខ្ពស់</option><option value="price-high">តម្លៃខ្ពស់ទៅទាប</option><option value="expiry">ជិតផុតកំណត់</option></select></label>
                </div>
                <div class="sd-bulk">
                  <label><input type="checkbox" id="sellerSelectAllEligible"><span>ជ្រើសទាំងអស់ដែលអាច Renew</span></label>
                  <span id="sellerBulkSelectionCount">0 selected</span>
                  <button type="button" id="sellerBulkRenew" class="sd-link" disabled><span data-seller-icon="refresh-cw"></span><span>Renew ដែលបានជ្រើស</span></button>
                </div>
                <div class="sd-table">
                  <div class="sd-thead"><span></span><span>ផលិតផល</span><span>តម្លៃ</span><span>ស្ថានភាព</span><span>ស្តុក</span><span>អ្នកមើល</span><span>ផុតកំណត់</span><span></span></div>
                  <div id="sellerProducts" class="sd-list"></div>
                </div>
              </div>
            </section>

            <!-- Orders -->
            <section class="seller-tab-panel sd-panel" id="sellerTabOrders" data-seller-panel="orders" hidden>
              <div class="sd-kpis sd-okpis">
                <div class="sd-kpi"><small>ថ្មីថ្ងៃនេះ</small><b id="sdoNewToday">0</b></div>
                <div class="sd-kpi"><small>ត្រូវរៀបចំ/ដឹក</small><b id="sdoToShip">0</b></div>
                <div class="sd-kpi"><small>បញ្ចប់ខែនេះ</small><b id="sdoDoneMonth">0</b></div>
                <div class="sd-kpi"><small>ចំណូលខែនេះ</small><b id="sdoRevenue">$0</b></div>
              </div>
              <nav class="sd-stabs sd-ostabs" role="tablist">
                <button type="button" class="seller-filter is-active" data-order-filter="all"><span>ទាំងអស់</span><small data-order-count="all">0</small></button>
                <button type="button" class="seller-filter" data-order-filter="pending"><span>ថ្មី</span><small class="sd-dot" data-order-count="pending">0</small></button>
                <button type="button" class="seller-filter" data-order-filter="processing"><span>កំពុងរៀបចំ</span><small data-order-count="processing">0</small></button>
                <button type="button" class="seller-filter" data-order-filter="shipped"><span>កំពុងដឹក</span><small data-order-count="shipped">0</small></button>
                <button type="button" class="seller-filter" data-order-filter="completed"><span>បានបញ្ចប់</span><small data-order-count="completed">0</small></button>
                <button type="button" class="seller-filter" data-order-filter="cancelled"><span>បានបោះបង់</span><small data-order-count="cancelled">0</small></button>
              </nav>
              <div class="sd-toolbar">
                <label class="sd-search"><span data-seller-icon="search"></span><input id="sellerOrderSearch" type="search" placeholder="ស្វែងរកលេខបញ្ជាទិញ ឈ្មោះ ឬទូរស័ព្ទ..." /></label>
                <label class="sd-select"><small>រយៈពេល៖</small><select id="sellerOrderPeriod"><option value="7">7 ថ្ងៃចុងក្រោយ</option><option value="30" selected>30 ថ្ងៃចុងក្រោយ</option><option value="90">90 ថ្ងៃចុងក្រោយ</option><option value="all">ទាំងអស់</option></select></label>
                <label class="sd-select"><small>ការទូទាត់៖</small><select id="sellerOrderPay"><option value="all">ទាំងអស់</option><option value="paid">បានបង់</option><option value="unpaid">មិនទាន់បង់</option></select></label>
              </div>
              <div class="sd-table sd-orders">
                <div class="sd-thead"><span>លេខ</span><span>ទំនិញ</span><span>អ្នកទិញ</span><span>សរុប</span><span>ការទូទាត់</span><span>ស្ថានភាព</span><span></span></div>
                <div id="sellerOrders" class="sd-list"></div>
              </div>
            </section>

            <!-- Offers -->
            <section class="seller-tab-panel sd-panel" id="sellerTabOffers" data-seller-panel="offers" hidden>
              <div id="sellerOffers" class="sd-list seller-list-rows"></div>
            </section>

            <!-- AURORA (admin only): supplier info, pending review, Smart Gallery -->
            <section class="seller-tab-panel sd-panel" id="sellerTabSupplier" data-seller-panel="supplier" hidden>
        <div id="adminSupplierProductsPanel" class="sd-supplier">
          <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div><p class="text-[10px] font-bold theme-accent-text">AURORA COMPUTER · PRODUCT MANAGEMENT</p><h2 class="mt-1 text-xl font-bold">គ្រប់គ្រងផលិតផល AURORA Computer</h2><p class="mt-1 text-[10px] text-slate-500">បែងចែកផលិតផលដែលបានផុស និងផលិតផលរង់ចាំពិនិត្យ។ បង្ហាញ ១០ ក្នុងមួយទំព័រ និងកែប្រែតាម Drawer។ ព័ត៌មានអ្នកផ្គត់ផ្គង់បង្ហាញតែអ្នកគ្រប់គ្រង។</p></div>
            <button type="button" id="adminSupplierRefresh" class="rounded-full border border-slate-200 px-4 py-2 text-[11px] font-bold">ផ្ទុកឡើងវិញ</button>
          </div>
          <details class="mb-5 rounded-2xl border border-slate-200 bg-slate-50">
            <summary class="cursor-pointer px-4 py-3 text-[11px] font-bold">＋ បន្ថែមផលិតផលថ្មី</summary>
          <form id="adminSupplierCreateForm" class="grid gap-3 border-t border-slate-200 p-4 sm:grid-cols-2">
            <div class="sm:col-span-2"><b class="text-[12px]">បង្កើតផលិតផលថ្មី</b></div>
            <label><span class="label">ឈ្មោះផលិតផល *</span><input class="field bg-white" name="title" required maxlength="160" placeholder="ឧ. ASUS ExpertBook B3605CCA"></label>
            <label><span class="label">Category *</span><input class="field bg-white" name="category" required maxlength="80" placeholder="Laptop"></label>
            <label><span class="label">តម្លៃលក់ដំបូង ($) *</span><input class="field bg-white" name="price" type="number" min="0" step="0.01" required></label>
            <label><span class="label">ស្តុក</span><select class="field bg-white" name="stock"><option value="1" selected>មានស្តុក</option><option value="0">អស់ស្តុក</option></select></label>
            <label><span class="label">ចំនួនស្តុក</span><input class="field bg-white" name="stock_quantity" type="number" min="0" step="1" placeholder="មិនកំណត់"></label>
            <label class="sm:col-span-2"><span class="label">ពិពណ៌នា</span><textarea class="field bg-white" name="description" rows="2" maxlength="5000"></textarea></label>
            <label><span class="label">ឈ្មោះអ្នកផ្គត់ផ្គង់</span><input class="field bg-white" name="supplier_name" aria-label="ឈ្មោះអ្នកផ្គត់ផ្គង់" value=""></label>
            <label><span class="label">Supplier URL (Admin only)</span><input class="field bg-white" name="supplier_url" type="url" placeholder="https://..."></label>
            <label><span class="label">Supplier Price ($)</span><input class="field bg-white" name="supplier_price" type="number" min="0" step="0.01" value="0"></label>
            <label><span class="label">Supplier Product Code</span><input class="field bg-white" name="supplier_product_code"></label>
            <div class="flex items-center justify-end sm:col-span-2"><button class="brand-gradient rounded-full px-5 py-2.5 text-[11px] font-bold text-white" type="submit">បង្កើតផលិតផល</button></div>
          </form>
          </details>
          <label class="mb-4 block"><span class="label">ស្វែងរកផលិតផល</span><input class="field" id="adminSupplierSearch" placeholder="ស្វែងរកតាមឈ្មោះ ឬប្រភេទ..."></label>
          <div class="admin-aurora-tabs" role="tablist" aria-label="ប្រភេទផលិតផល"><button type="button" class="admin-aurora-tab is-active" data-aurora-tab="published">ផលិតផលបានផុសរួច</button><button type="button" class="admin-aurora-tab" data-aurora-tab="pending">ផលិតផលរង់ចាំពិនិត្យ <span id="adminAuroraPendingCount">0</span></button></div>
          <div id="adminSupplierProductsList"><p class="py-6 text-center text-xs text-slate-400">កំពុងផ្ទុកផលិតផល...</p></div>
          <section class="mt-6 rounded-2xl border border-slate-200 p-4" id="adminSmartGalleryPanel">
            <div class="mb-3">
              <p class="text-[10px] font-bold text-violet-700">SMART PRODUCT GALLERY</p>
              <h3 class="mt-1 text-sm font-bold">ស្វែងរករូបផលិតផលបន្ថែម</h3>
              <p class="mt-1 text-[10px] text-slate-500">ស្វែងរកតាមឈ្មោះផលិតផល រួចពិនិត្យម៉ូដែល និងរូបភាពមុនអនុម័ត។ រូបដែលអនុម័តនឹងបង្ហោះទៅ Telegram មុនបង្ហាញក្នុងវិចិត្រសាលរូបភាព។</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <input class="field min-w-0 flex-1" id="adminGalleryProductSearch" aria-label="ស្វែងរកឈ្មោះផលិតផលក្នុងវិចិត្រសាលរូបភាព" placeholder="ស្វែងរកឈ្មោះផលិតផល..." autocomplete="off">
              <button type="button" id="adminGalleryProductSearchRun" class="rounded-full bg-slate-900 px-4 py-2 text-[10px] font-bold text-white">ស្វែងរកផលិតផល</button>
            </div>
            <div id="adminGalleryProductResults" class="mt-3 space-y-2"><p class="text-[10px] text-slate-400">វាយឈ្មោះផលិតផលដើម្បីចាប់ផ្តើម។</p></div>
            <div class="mt-5 border-t border-slate-100 pt-4">
              <div class="mb-2 flex items-center justify-between gap-2"><b class="text-[11px]">រូបភាពរង់ចាំអ្នកគ្រប់គ្រងអនុម័ត</b><button type="button" id="adminGalleryCandidatesRefresh" class="text-[10px] font-bold text-violet-700">ផ្ទុកឡើងវិញ</button></div>
              <div id="adminGalleryCandidates" class="space-y-3"><p class="text-[10px] text-slate-400">កំពុងផ្ទុក...</p></div>
            </div>
          </section>
        </div>
            </section>

            <!-- Shop profile -->
            <!-- «ស្តុក»: private inventory, free for verified shops (rendered by renderInventory) -->
                        <section class="seller-tab-panel sd-panel" id="sellerTabShop" data-seller-panel="shop" hidden>
              <div id="sellerShopProfileForm" class="sd-shopinfo">
                <div class="sd-si-hero">
                <label class="sd-si-cover" title="ប្តូររូបគម្រប">
                  <div class="seller-shop-cover-preview" id="sellerShopCoverPreview"><span>រូបគម្របហាង</span></div>
                  <span class="sd-si-glass"><span data-seller-icon="camera"></span><span>ប្តូររូបគម្រប</span></span>
                  <input id="sellerShopCover" type="file" accept="image/jpeg,image/png,image/webp" />
                </label>
                <div class="sd-si-head">
                  <label class="sd-si-logo" title="ប្តូររូបសញ្ញាហាង">
                    <div class="seller-shop-logo-preview" id="sellerShopLogoPreview"></div>
                    <span class="sd-si-cam" data-seller-icon="camera"></span>
                    <input id="sellerShopLogo" type="file" accept="image/jpeg,image/png,image/webp" />
                  </label>
                  <div class="sd-si-stats" id="sellerShopStats"></div>
                </div>
                <div class="sd-si-kpis" id="sellerShopKpis"></div>
                </div>
                <div class="sd-si-fields" id="sellerShopFields"></div>
                <div class="sd-si-acts">
                  <button type="button" class="sd-si-act" data-sd-view-shop><span data-seller-icon="store"></span><span>មើលហាង</span></button>
                  <button type="button" class="sd-si-act" data-sd-share-shop><span data-seller-icon="share"></span><span>ចែករំលែកហាង</span></button>
                </div>
                <input id="sellerShopName" type="hidden" /><input id="sellerShopLocation" type="hidden" /><textarea id="sellerShopDescription" hidden></textarea>
              </div>
            </section>
          </div>
          <div class="sd-odrawer" id="sellerOrderDrawer" hidden><div class="sd-odim" data-sdo-close></div><aside class="sd-opanel" role="dialog" aria-modal="true" aria-labelledby="sellerOrderTitle"></aside></div>
        </div>
      </div>
    </section>

    <!-- 6. ADMIN VIEW: management only (sidebar on PC, icon tabs on phone) -->
    <section class="view" id="view-stock" aria-label="ស្តុក">
      <div class="shell stk" id="stockApp"></div>
    </section>

    <section class="view" id="view-admin">
      <div class="shell ad-shell">
        <div class="ad-app">
          <aside class="ad-side" aria-label="ម៉ឺនុយអ្នកគ្រប់គ្រង">
            <div class="ad-me"><span class="ad-me-icon"><span data-icon="shield" data-icon-size="17"></span></span><div><b>អ្នកគ្រប់គ្រង</b><small id="adminMeName"></small></div></div>
            <p class="ad-grp">ហាង</p>
            <button type="button" class="ad-nav" data-support-chat><span data-icon="chat" data-icon-size="17"></span><span>ឆាតអតិថិជន</span></button>
            <button type="button" class="ad-nav" data-admin-go="products"><span data-icon="package" data-icon-size="17"></span><span>គ្រប់គ្រងទំនិញ</span></button>
            <p class="ad-grp">ប្រព័ន្ធ</p>
            <button type="button" class="ad-nav" data-admin-go="system"><span data-icon="activity" data-icon-size="17"></span><span>ស្ថានភាពប្រព័ន្ធ</span><i class="ad-dot" id="adminSystemDot" hidden></i></button>
            <p class="ad-grp">គេហទំព័រ</p>
            <button type="button" class="ad-nav" data-admin-go="settings"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg><span>ការកំណត់</span></button>
          </aside>
          <div class="ad-main">
            <div class="ad-phead"><span class="ad-me-icon"><span data-icon="shield" data-icon-size="17"></span></span><div><b>ផ្ទាំងអ្នកគ្រប់គ្រង</b><small data-admin-me-name></small></div></div>
            <nav class="ad-tabs" aria-label="ផ្នែក">
              <button type="button" class="ad-tab" data-admin-go="products"><span data-icon="package" data-icon-size="17"></span><span>ទំនិញ</span></button>
              <button type="button" class="ad-tab" data-support-chat><span data-icon="chat" data-icon-size="17"></span><span>ឆាត</span></button>
              <button type="button" class="ad-tab" data-admin-go="system"><span data-icon="activity" data-icon-size="17"></span><span>ប្រព័ន្ធ</span></button>
              <button type="button" class="ad-tab" data-admin-go="settings"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg><span>ការកំណត់</span></button>
            </nav>
            <header class="ad-bar"><h1 id="adminPageTitle">គ្រប់គ្រងទំនិញ</h1></header>
            <section class="admin-section-panel" data-admin-panel="products" hidden>
              <div class="ad-prod-tools">
                <label class="ad-search"><span data-icon="search" data-icon-size="18"></span><input id="adminProdSearch" type="search" autocomplete="off" placeholder="ស្វែងរកឈ្មោះ ឬកូដទំនិញ..." aria-label="ស្វែងរកទំនិញ"></label>
                <button type="button" class="ad-line" data-admin-prod-new="product"><span data-icon="plus" data-icon-size="15"></span><span>ផលិតផល</span></button>
                <button type="button" class="ad-line" data-admin-prod-new="skin"><span data-icon="plus" data-icon-size="15"></span><span>ស្កុត</span></button>
              </div>
              <div id="adminProdList"></div>
            </section>
            <section class="admin-section-panel" data-admin-panel="system" hidden>
        <div class="mb-6 rounded-3xl bg-white p-5 soft-shadow sm:p-6">
          <h2 class="text-lg font-bold">ស្ថានភាពប្រព័ន្ធ (របៀបថែទាំ)</h2>
          <label class="mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <span><b class="block text-[12px]">បើកមុខងារកំពុងអភិវឌ្ឍន៍</b><small class="text-[10px] text-slate-500">ពេលបើក អ្នកទិញ និងអ្នកលក់មិនអាចប្រើផ្សារបានទេ។</small></span>
            <input class="maintenance-switch" id="maintenanceToggle" type="checkbox" />
          </label>
          <label class="mt-4 block"><span class="label">សារជូនដំណឹង</span><textarea class="field min-h-[80px]" id="maintenanceMessageInput" maxlength="1000"></textarea></label>
          <div class="mt-4 flex items-center justify-between">
            <p class="text-[10px] text-slate-400" id="maintenanceStatusHint">ស្ថានភាពបច្ចុប្បន្ន៖ កំពុងដំណើរការ</p>
            <button class="brand-gradient rounded-full px-5 py-2.5 text-[11px] font-bold text-white" id="saveMaintenanceSettings" type="button">រក្សាទុកស្ថានភាព</button>
          </div>
        </div>
        <div class="mb-6 rounded-3xl bg-white p-5 soft-shadow sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-bold">ស្ថានភាព Telegram បូត</h2>
              <p class="text-[10px] text-slate-400">ពិនិត្យបូត, ឆានែលនិងសិទ្ធិផ្ទុករូបភាព។</p>
            </div>
            <button class="rounded-full bg-slate-900 px-5 py-2.5 text-[11px] font-bold text-white" id="telegramDiagnosticsBtn" type="button">ពិនិត្យស្ថានភាព</button>
          </div>
          <div class="admin-telegram-diagnostics-result mt-4" id="telegramDiagnosticsResult" aria-live="polite">ចុច «ពិនិត្យស្ថានភាព» ដើម្បីពិនិត្យការភ្ជាប់ Telegram។</div>
        </div>
            </section>
            <section class="admin-section-panel" data-admin-panel="moderation" hidden>
              <label class="ad-search"><span data-icon="search" data-icon-size="18"></span><input id="adminModSearch" type="search" autocomplete="off" placeholder="វាយ ID ហាង ឬកូដផុស..." aria-label="ស្វែងរក ID ហាង ឬកូដផុស" /><button type="button" id="adminModSearchRun" class="ad-search-go">ស្វែងរក</button></label>
              <p class="ad-hint"><span>ID ហាង ឧ.</span> <code>S-1024</code> · <span>កូដផុស ឧ.</span> <code>P-A1B2C3D4</code> <span>(មាននៅលើទំព័រផុសនីមួយៗ)</span> · <span>ឬឈ្មោះហាង</span></p>
              <div id="adminModResult" class="ad-mod"></div>
            </section>
            <section class="admin-section-panel" data-admin-panel="applications" hidden>
                  <section hidden class="admin-control-card admin-applications-card" id="adminVendorApplicationsPanel">
                    <header class="admin-applications-heading">
                      <span class="admin-applications-icon" aria-hidden="true"><span data-icon="user-check" data-icon-size="20"></span></span>
                      <div><p>SELLER VERIFICATION</p><h2>ពាក្យស្នើសុំអ្នកលក់</h2><small>ពិនិត្យ និងគ្រប់គ្រងសំណើចុះឈ្មោះអ្នកលក់</small></div>
                    </header>
                    <div class="mb-5 grid grid-cols-3 gap-3">
                      <div class="rounded-2xl bg-white p-4 soft-shadow"><p class="text-[10px] text-slate-500">កំពុងរង់ចាំ</p><b class="mt-1 block text-2xl" id="adminPendingCount">0</b></div>
                      <div class="rounded-2xl bg-white p-4 soft-shadow"><p class="text-[10px] text-slate-500">បានអនុម័ត</p><b class="mt-1 block text-2xl theme-accent-text" id="adminApprovedCount">0</b></div>
                      <div class="rounded-2xl bg-white p-4 soft-shadow"><p class="text-[10px] text-slate-500">បានបដិសេធ</p><b class="mt-1 block text-2xl text-rose-600" id="adminRejectedCount">0</b></div>
                    </div>
                    <div class="admin-applications-list">
                      <label class="ad-search ad-app-search"><span data-icon="search" data-icon-size="18"></span><input id="adminAppSearch" type="search" autocomplete="off" placeholder="ស្វែងរក ID ហាង ឈ្មោះ ឬលេខទូរសព្ទ..." aria-label="ស្វែងរកពាក្យស្នើសុំ" /></label>
                      <div class="space-y-3" id="adminApplications"></div>
                    </div>
                  </section>
            </section>
            <section class="admin-section-panel" data-admin-panel="shop" hidden>
                  <section class="admin-control-card admin-official-shop-panel" id="adminManagedShopPanel">
                    <div class="admin-official-shop-card">
                      <div class="admin-official-shop-identity">
                        <div class="admin-official-shop-mark" aria-hidden="true"><span data-icon="store" data-icon-size="22"></span></div>
                        <div class="min-w-0">
                          <p class="admin-official-shop-eyebrow">OFFICIAL SHOP MANAGEMENT</p>
                          <h2 class="admin-official-shop-title">គ្រប់គ្រងហាងផ្លូវការ</h2>
                          <p class="admin-official-shop-description">គ្រប់គ្រង AURORA Computer ដាច់ដោយឡែកពីហាងអ្នកលក់ធម្មតា។</p>
                        </div>
                      </div>
                      <div class="admin-official-shop-summary" id="adminManagedShopStatus" aria-live="polite">កំពុងផ្ទុកព័ត៌មានហាង...</div>
                      <div class="admin-official-shop-actions">
                        <button type="button" id="adminManagedShopEdit" class="admin-official-shop-edit"><span data-icon="pencil" data-icon-size="15"></span> កែព័ត៌មានហាង</button>
                        <button type="button" id="adminManagedShopOpen" class="admin-official-shop-view">មើលទំព័រហាង <span data-icon="external-link" data-icon-size="14"></span></button>
                        <button type="button" id="adminManagedShopReload" class="admin-official-shop-reload" aria-label="ផ្ទុកព័ត៌មានហាងឡើងវិញ" title="ផ្ទុកឡើងវិញ"><span data-icon="refresh-cw" data-icon-size="15"></span></button>
                      </div>
                    </div>
                    <div class="admin-official-shop-modal" id="adminManagedShopModal" hidden aria-hidden="true">
                      <section class="admin-official-shop-dialog" aria-labelledby="adminManagedShopModalTitle">
                        <header class="admin-official-shop-modal-header">
                          <div><h2 id="adminManagedShopModalTitle">កែព័ត៌មានហាងផ្លូវការ</h2><p>កែប្រែព័ត៌មានសាធារណៈរបស់ AURORA Computer</p></div>
                          <button type="button" class="admin-official-shop-close" data-admin-shop-close aria-label="បិទ"><span data-icon="x" data-icon-size="19"></span></button>
                        </header>
                        <form id="adminManagedShopForm" class="admin-official-shop-form">
                          <div class="admin-official-shop-id-row">
                            <div><span class="admin-official-shop-field-label">Shop ID</span><strong id="adminManagedShopId">—</strong></div>
                            <span class="admin-official-shop-fixed"><span data-icon="shield-check" data-icon-size="13"></span> Official Shop</span>
                          </div>
                          <label><span class="label">ឈ្មោះហាង</span><input class="field" name="store_name" required maxlength="80"></label>
                          <label><span class="label">ទីតាំងហាង</span><input class="field" name="store_location" maxlength="160"></label>
                          <label><span class="label">ការពិពណ៌នាហាង</span><textarea class="field" name="description" rows="3" maxlength="1000"></textarea></label>
                          <div class="admin-official-shop-media-grid">
                            <label><span class="label">រូបសញ្ញាហាង</span><input class="field" name="logo" type="file" accept="image/jpeg,image/png,image/webp"><span id="adminManagedShopLogoPreview" class="admin-official-shop-preview">មិនទាន់មានរូបសញ្ញា</span></label>
                            <label><span class="label">គម្របហាង</span><input class="field" name="cover" type="file" accept="image/jpeg,image/png,image/webp"><span id="adminManagedShopCoverPreview" class="admin-official-shop-preview">មិនទាន់មានគម្រប</span></label>
                          </div>
                          <footer class="admin-official-shop-modal-footer">
                            <button type="button" class="admin-official-shop-cancel" data-admin-shop-close>បោះបង់</button>
                            <button type="submit" class="admin-official-shop-save"><span data-icon="save" data-icon-size="15"></span> រក្សាទុកព័ត៌មានហាង</button>
                          </footer>
                        </form>
                      </section>
                    </div>
                  </section>
            </section>
            <section class="admin-section-panel" data-admin-panel="settings" hidden><div class="st">
              <div class="st-tabs" id="adminSettingsTabs" role="tablist" aria-label="ការកំណត់"></div>
              <div id="adminSettingsList" role="tabpanel"></div>
              <div class="st-wm" id="adminImageWatermarkPanel" role="tabpanel" aria-label="Watermark" hidden>
                <div id="imageWatermarkPreview"><img id="imageWatermarkPreviewImage" alt="" aria-hidden="true"><span id="imageWatermarkPreviewText" style="left:50%;top:50%" role="slider" aria-label="ទីតាំង Watermark" tabindex="0" data-user-content>Houtly</span></div>
                <div class="st-wm-form">
                  <p class="st-info">អូសអក្សរលើរូប ដើម្បីដាក់ទីតាំង។ Watermark ដាក់តែលើរូបដែលអតិថិជនទាញយក។</p>
                  <label class="st-line"><span>ដាក់ Watermark</span><input type="checkbox" class="st-switch" role="switch" id="imageWatermarkEnabled" checked></label>
                  <div class="st-field"><label class="st-label" for="imageWatermarkText">អក្សរ</label><input class="st-in" id="imageWatermarkText" maxlength="80" value="Houtly" autocomplete="off"></div>
                  <div class="st-field"><label class="st-label" for="imageWatermarkFontSize">ទំហំអក្សរ <output id="imageWatermarkSizeValue" for="imageWatermarkFontSize">72</output></label><input id="imageWatermarkFontSize" type="range" min="8" max="96" step="1" value="72"></div>
                  <div class="st-field"><label class="st-label" for="imageWatermarkOpacity">ភាពដិត <output id="imageWatermarkOpacityValue" for="imageWatermarkOpacity">22%</output></label><input id="imageWatermarkOpacity" type="range" min="3" max="50" value="22"></div>
                  <label class="st-line"><span class="st-label">ពណ៌អក្សរ</span><input id="imageWatermarkColor" type="color" value="#e5e7eb"></label>
                  <button id="saveImageWatermark" type="button" class="st-save">រក្សាទុក</button>
                </div>
              </div>
            </div></section>
            <section class="admin-section-panel" data-admin-panel="safety" hidden>
        <div class="mb-6 rounded-3xl bg-white p-5 soft-shadow sm:p-6" id="adminBuyerSafetyPanel">
          <h2 class="text-lg font-bold">ការណែនាំសុវត្ថិភាពអ្នកទិញ</h2>
          <label class="mt-4 block"><span class="label">ការណែនាំនីមួយៗ ១ បន្ទាត់ (អតិបរមា ៨) · បង្ហាញលើទំព័រផលិតផលទាំងអស់</span><textarea class="field min-h-[130px]" id="buyerSafetyTipsInput" maxlength="1800" rows="5"></textarea></label>
          <div class="mt-4 flex flex-wrap items-center justify-end gap-2">
            <button class="admin-safety-reset" id="resetBuyerSafetyTips" type="button">ប្រើអត្ថបទដើម</button>
            <button class="admin-safety-save" id="saveBuyerSafetyTips" type="button">រក្សាទុកការណែនាំ</button>
          </div>
        </div>

            </section>
            <section class="admin-section-panel" data-admin-panel="library-payments" hidden>
              <section id="adminLibraryPaymentPanel">
                <div class="admin-chat-detail-content">
                  <div class="admin-chat-detail-placeholder" id="libraryAdminDetailEmpty">
                    <span data-icon="receipt" data-icon-size="28"></span>
                    <b>ជ្រើសរើសសំណើទូទាត់</b>
                    <small>ជ្រើសរើសធាតុពីបញ្ជីខាងឆ្វេង ដើម្បីមើលព័ត៌មានលម្អិត។</small>
                  </div>
                  <div id="libraryPaymentDetail" hidden></div>
                  <section class="admin-chat-future-panel" id="libraryAdminBooksPanel" hidden>
                    <span data-icon="book-open" data-icon-size="28"></span><h3>គ្រប់គ្រងសៀវភៅ</h3><p>ផ្នែកនេះនឹងត្រូវអនុវត្តនៅដំណាក់កាលបន្ទាប់។</p>
                  </section>
                  <section class="admin-chat-future-panel" id="libraryAdminUsersPanel" hidden>
                    <span data-icon="users" data-icon-size="28"></span><h3>អ្នកប្រើប្រាស់</h3><p>ផ្នែកនេះនឹងត្រូវអនុវត្តនៅដំណាក់កាលបន្ទាប់។</p>
                  </section>
                  <section id="libraryAdminKhqrPanel" hidden>
                    <div class="library-payment-admin-page-head"><h2 id="libraryPaymentAdminTitle">កំណត់ KHQR និងការទូទាត់</h2></div>
                    <form id="libraryPaymentSettingsForm" class="library-payment-admin-form">
                      <h3>ការកំណត់ KHQR</h3>
                      <label><span class="label">តម្លៃសមាជិកភាព ១ ខែ (USD)</span><input class="field" id="libraryMonthlyPrice" type="number" min="0.01" step="0.01" required></label>
                      <label><span class="label">ឈ្មោះអ្នកទទួល KHQR</span><input class="field" id="libraryKhqrRecipient" maxlength="120" required></label>
                      <label><span class="label">រូប KHQR សកម្ម</span><input class="field" id="libraryKhqrFile" type="file" accept="image/jpeg,image/png,image/webp"></label>
                      <div id="libraryKhqrCurrent" class="library-payment-qr"></div>
                      <button class="library-payment-submit" type="submit">រក្សាទុកការកំណត់</button>
                    </form>
                  </section>
                  <p id="libraryPaymentAdminStatus" role="status" aria-live="polite"></p>
                </div>
              </section>
            </section>
          </div>
        </div>
      </div>
    </section>
` },
    // Stays mounted: guests need it, and Telegram's sign-in button must not be moved around.
    'sign-in': { group: 'sign-in', html: String.raw`
  <div aria-hidden="true" class="modal" id="authModal">
    <section class="modal-box auth-box max-w-[400px] p-6 sm:p-7">
      <div class="auth-head">
        <div>
          <h2 id="authTitle">សូមស្វាគមន៍មកកាន់ Houtly</h2>
          <p class="auth-sub">ទិញគ្រឿងបន្លាស់សម្រាប់ទូរស័ព្ទ និងកុំព្យូទ័រ</p>
        </div>
        <button class="close-btn" data-close="authModal" aria-label="បិទ" title="បិទ"></button>
      </div>

      <div class="auth-tabs" role="tablist">
        <button class="auth-tab active" data-auth-mode="login">ចូលគណនី</button>
        <button class="auth-tab" data-auth-mode="register">បង្កើតគណនី</button>
      </div>

      <div class="auth-role-block hidden" id="authRoleWrap" aria-hidden="true">
        <div class="auth-role-picker" role="group" aria-label="ប្រភេទគណនី">
          <button type="button" class="auth-role-option is-active" data-auth-role="buyer" aria-pressed="true"><span data-icon="bag" data-icon-size="16"></span><span>អ្នកទិញ</span></button>
          <button type="button" class="auth-role-option" data-auth-role="seller" aria-pressed="false"><span data-icon="store" data-icon-size="16"></span><span>អ្នកលក់</span></button>
        </div>
        <p class="auth-role-hint" id="authRoleHint" role="note"></p>
      </div>

      <form class="auth-form" id="authForm">
        <div class="auth-social">
          <button class="google-login-button auth-google" id="googleLoginBtn" type="button">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.02 13.22l7.98 6.19C11.94 13.72 17.48 9.5 24 9.5Z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.65 5.94c4.46-4.12 7.12-10.2 7.12-17.59Z"/>
            <path fill="#FBBC05" d="M10.01 28.59A14.4 14.4 0 0 1 9.25 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.58 10.78l7.43-6.19Z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.86l-7.65-5.94c-2.13 1.43-4.86 2.28-8.26 2.28-6.52 0-12.06-4.22-14-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
          </svg>
            <span>បន្តជាមួយ Google</span>
          </button>
          <div class="telegram-login-theme auth-telegram" id="telegramLoginWidgetWrap">
            <div id="telegramLoginWidget"></div>
          </div>
        </div>
        <div class="auth-divider"><span>ឬ</span></div>
        <label class="hidden block" id="authNameWrap"><span class="label">ឈ្មោះពេញ</span><input class="field" id="authName" placeholder="ឈ្មោះរបស់អ្នក" /></label>
        <label class="block"><span class="label">លេខទូរស័ព្ទ ឬ អ៊ីមែល</span><input class="field" id="authIdentity" placeholder="012 345 678 ឬ name@email.com" required /></label>
        <label class="block"><span class="auth-label-row"><span class="label">ពាក្យសម្ងាត់</span><button class="auth-forgot" id="forgotPasswordBtn" type="button" title="ភ្លេចពាក្យសម្ងាត់? សង្គ្រោះតាម Telegram">ភ្លេចពាក្យសម្ងាត់?</button></span><input class="field" id="authPassword" type="password" autocomplete="current-password" minlength="6" placeholder="បញ្ចូលពាក្យសម្ងាត់" required /></label>
        <label class="hidden block" id="authOtpWrap"><span class="label">លេខកូដផ្ទៀងផ្ទាត់ SMS</span><input class="field" id="authOtp" inputmode="numeric" maxlength="8" placeholder="បញ្ចូលលេខកូដ SMS" type="text" /></label>
        <label class="auth-agree hidden" id="authAgreeWrap"><input type="checkbox" id="authAgree" /><span class="auth-agree-box" aria-hidden="true"></span><span><span>ខ្ញុំបានអាន និងយល់ព្រមលើ</span> <button type="button" class="auth-agree-link" data-open-rules>ច្បាប់ការប្រើប្រាស់ Houtly</button></span></label>
        <button type="submit" class="auth-submit" id="authSubmit">ចូលគណនី</button>
        <p class="auth-hint" id="authHint">ប្រើលេខទូរស័ព្ទ ឬអ៊ីមែលដែលភ្ជាប់ជាមួយគណនី Houtly របស់អ្នក។</p>
      </form>
      <div class="hs-prefs">
        <div class="hs-pref" role="group" aria-label="ភាសា"><span>ភាសា</span><div><button type="button" data-pref-lang="km" data-user-content>ខ្មែរ</button><button type="button" data-pref-lang="en" data-user-content>English</button><button type="button" data-pref-lang="zh-CN" data-user-content>中文</button></div></div>
        <div class="hs-pref" role="group" aria-label="ពណ៌វេបសាយ"><span>ពណ៌វេបសាយ</span><div><button type="button" data-pref-theme="colorful"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><span>ភ្លឺ</span></button><button type="button" data-pref-theme="dark"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg><span>ងងឹត</span></button></div></div>
      </div>

      <!-- Telegram Password Recovery -->
      <form class="hidden mt-4 space-y-3" id="telegramRecoveryForm">
        <label class="block"><span class="label">Email គណនី Houtly</span><input class="field" id="recoveryEmail" type="email" autocomplete="email" required placeholder="name@email.com" /></label>
        <div class="rounded-xl border border-amber-200 bg-amber-50 p-3">
          <b class="block text-[10px] text-amber-800">អ្នកគ្រប់គ្រងមិនទាន់ភ្ជាប់ Telegram?</b>
          <input class="field mt-2 bg-white" id="adminBootstrapKey" aria-label="Admin Recovery Key" type="password" autocomplete="current-password" placeholder="Admin Recovery Key" />
          <button class="mt-2 w-full rounded-full border border-amber-300 bg-white py-2 text-[10px] font-bold text-amber-800" id="bootstrapAdminTelegramBtn" type="button">ភ្ជាប់ Telegram ទៅអ្នកគ្រប់គ្រង</button>
        </div>
        <button class="w-full rounded-full border border-sky-200 bg-sky-50 py-2.5 text-[10px] font-bold text-sky-700" id="requestRecoveryOtpBtn" type="button">ផ្ញើ OTP ទៅ Telegram</button>
        <label class="block"><span class="label">OTP ៦ ខ្ទង់</span><input class="field" id="recoveryOtp" inputmode="numeric" maxlength="6" required placeholder="បញ្ចូលលេខកូដ Telegram" /></label>
        <label class="block"><span class="label">ពាក្យសម្ងាត់ថ្មី</span><input class="field" id="recoveryNewPassword" type="password" autocomplete="new-password" minlength="8" maxlength="72" required placeholder="យ៉ាងតិច ៨ តួអក្សរ" /></label>
        <button class="brand-gradient w-full rounded-full py-3 text-[11px] font-bold text-white" id="confirmRecoveryBtn" type="submit">ផ្ទៀងផ្ទាត់ និងសង្គ្រោះគណនី</button>
        <button class="w-full py-1.5 text-[10px] font-bold text-slate-500" id="backToLoginBtn" type="button">ត្រឡប់ទៅចូលគណនី</button>
      </form>
    </section>
  </div>
` },
    'forms': { group: 'account', html: String.raw`
<!-- 2. Seller Registration Modal -->
  <div aria-hidden="true" class="modal" id="sellerModal">
    <section class="modal-box max-w-[560px] p-6 sm:p-7">
      <div class="mb-5 flex items-start justify-between">
        <div>
          <p class="text-[10px] font-bold theme-accent-text">SELLER REGISTRATION</p>
          <h2 class="mt-1 text-xl font-bold" id="sellerModalTitle">ចុះឈ្មោះក្លាយជាអ្នកលក់</h2>
        </div>
        <button class="close-btn" data-close="sellerModal"></button>
      </div>
      <div class="seller-signup-note hidden" id="sellerSignupNote" role="note">
        <span class="seller-signup-note-icon" data-icon="info" data-icon-size="16"></span>
        <span class="seller-signup-note-text"><b>អ្នកបានជ្រើស «អ្នកលក់» ពេលបង្កើតគណនី។</b><small>មិនទាន់ចង់បើកហាងទេ? គណនីនៅជាអ្នកទិញ ហើយអាចបើកហាងពេលក្រោយបាន។</small></span>
        <button type="button" class="seller-signup-later" data-close="sellerModal">ពេលក្រោយ</button>
      </div>
      <form class="space-y-3" id="sellerApplyForm">
        <p class="seller-sec">ព័ត៌មានហាង</p>
        <div class="grid gap-3 sm:grid-cols-2">
          <label><span class="label">ឈ្មោះហាង *</span><input class="field" id="shopName" maxlength="70" placeholder="ឧ. ហាងទូរស័ព្ទ សុភា" required /></label>
          <label><span class="label">លេខទូរស័ព្ទ / Telegram *</span><input class="field" id="shopContact" placeholder="012 345 678 / @username" required /></label>
          <label class="sm:col-span-2"><span class="label">អាសយដ្ឋានហាង *</span><input class="field" id="shopAddress" placeholder="ផ្ទះលេខ... ផ្លូវ... ខណ្ឌ... រាជធានី/ខេត្ត" required /></label>
        </div>
        <div class="seller-docs" id="sellerDocs">
          <p class="seller-sec label">ឯកសារផ្ទៀងផ្ទាត់ <span class="seller-doc-count" data-doc-count>0/3</span></p>
          <p class="seller-docs-hint">ដាក់គ្រប់ទាំង ៣ ដើម្បីស្នើផ្ទៀងផ្ទាត់ · ហាងថ្មីអាចដាក់ពេលក្រោយ · ទំហំអតិបរមា 20MB</p>
          <label class="seller-doc" for="sellerDoc_owner_with_id" data-seller-doc="owner_with_id">
            <span class="seller-doc-thumb" data-doc-thumb></span>
            <span class="seller-doc-text"><b>រូបម្ចាស់កាន់អត្តសញ្ញាណប័ណ្ណនៅហាង</b><small data-doc-note>រូបភាព · ឲ្យឃើញមុខ និងហាង</small></span>
            <span class="seller-doc-state" data-doc-state>ជ្រើស</span>
          </label>
          <input accept="image/jpeg,image/png,image/webp" class="hidden" id="sellerDoc_owner_with_id" data-seller-doc-input="owner_with_id" type="file" />
          <label class="seller-doc" for="sellerDoc_id_card" data-seller-doc="id_card">
            <span class="seller-doc-thumb" data-doc-thumb></span>
            <span class="seller-doc-text"><b>អត្តសញ្ញាណប័ណ្ណ</b><small data-doc-note>រូបភាព ឬ PDF · ឲ្យអានអក្សរបានច្បាស់</small></span>
            <span class="seller-doc-state" data-doc-state>ជ្រើស</span>
          </label>
          <input accept="image/jpeg,image/png,image/webp,application/pdf,.pdf" class="hidden" id="sellerDoc_id_card" data-seller-doc-input="id_card" type="file" />
          <label class="seller-doc" for="sellerDoc_shop_front" data-seller-doc="shop_front">
            <span class="seller-doc-thumb" data-doc-thumb></span>
            <span class="seller-doc-text"><b>រូបមុខហាង</b><small data-doc-note>រូបភាព · ឲ្យឃើញស្លាកហាង</small></span>
            <span class="seller-doc-state" data-doc-state>ជ្រើស</span>
          </label>
          <input accept="image/jpeg,image/png,image/webp" class="hidden" id="sellerDoc_shop_front" data-seller-doc-input="shop_front" type="file" />
        </div>
        <div class="seller-form-foot">
          <button type="button" class="seller-btn-ghost" data-close="sellerModal">បោះបង់</button>
          <button type="submit" class="seller-btn-main">ដាក់ស្នើ</button>
        </div>
      </form>
    </section>
  </div>

  <!-- 3. Post or edit a product or a skin (Note.md 13.27). The Admin edits the choices and the fields inside the form. -->
  <div aria-hidden="true" class="modal pf" id="productFormModal">
    <section class="modal-box pf-box" role="dialog" aria-modal="true" aria-labelledby="productFormTitle">
      <header class="pf-head">
        <h2 id="productFormTitle">ផុសទំនិញថ្មី</h2>
        <div class="pf-seg" id="productKind" role="radiogroup" aria-label="ប្រភេទ">
          <button type="button" role="radio" aria-checked="true" data-product-kind="product">គ្រឿងកុំព្យូទ័រ</button>
          <button type="button" role="radio" aria-checked="false" data-product-kind="skin">ស្កុត</button>
        </div>
        <button class="pf-close" data-close="productFormModal" type="button" aria-label="បិទ" title="បិទ"><span data-icon="x" data-icon-size="20"></span></button>
      </header>
      <form class="pf-form" id="productForm">
        <input id="editProductId" type="hidden" />
        <div class="pf-body">
          <div class="pf-photos">
            <div id="productImageAlbum" class="pf-album" aria-live="polite"></div>
            <input accept="image/jpeg,image/png,image/webp" class="pf-file" id="productImage" multiple type="file" aria-label="បន្ថែមរូប" />
            <div id="productUploadStatus" class="product-upload-status" role="status" aria-live="polite" hidden><span id="productUploadLabel">កំពុងបង្ហោះរូបភាព...</span><div class="product-upload-progress"><span id="productUploadProgressBar"></span></div></div>
          </div>
          <div class="pf-grid">
            <label class="pf-f pf-wide"><span class="label">ឈ្មោះទំនិញ <i aria-hidden="true">*</i></span><input class="field" id="productTitle" maxlength="90" required /></label>
            <div class="pf-row pf-wide">
              <label class="pf-f pf-usd"><span class="label">តម្លៃ <i aria-hidden="true">*</i></span><input class="field" id="productPrice" min="0.01" placeholder="0.00" required step="0.01" type="number" inputmode="decimal" /></label>
              <label class="pf-f pf-usd"><span class="label">តម្លៃមុនបញ្ចុះ</span><input class="field" id="productOriginalPrice" min="0" step="0.01" type="number" inputmode="decimal" /></label>
              <label class="pf-f" data-not-skin><span class="label">ចំនួនស្តុក</span><input class="field" id="productStockQuantity" type="number" min="0" step="1" inputmode="numeric" placeholder="មានស្តុក" title="ទុកទទេ = មានស្តុក · 0 = អស់ស្តុក" /></label>
              <label class="pf-f" data-not-skin><span class="label">ស្ថានភាព</span><select class="field" id="productCondition"><option value="ថ្មី ១០០%">ថ្មី ១០០%</option><option value="ល្អដូចថ្មី">ល្អដូចថ្មី</option><option value="ប្រើរួចស្អាត">ប្រើរួចស្អាត</option></select></label>
              <select id="productStock" hidden aria-hidden="true" tabindex="-1"><option value="1" selected>មានស្តុក</option><option value="0">អស់ស្តុក</option></select>
            </div>
            <!-- Only for an old product of another main category; the shop posts Accessories and skins. -->
            <label class="pf-f pf-wide" id="productCategoryRow" hidden><span class="label">ប្រភេទ <i aria-hidden="true">*</i></span><select class="field" id="productCategory"><option value="">ជ្រើសរើសប្រភេទ</option></select></label>
            <label class="pf-f" data-not-skin><span class="label">ប្រភេទរង <i aria-hidden="true">*</i></span><select class="field" id="productSubcategory" required><option value="">ជ្រើសរើស</option></select></label>
            <label class="pf-f" data-not-skin><span class="label">ប្រភេទលម្អិត</span><select class="field" id="productDetailType"><option value="">ជ្រើសរើស</option></select></label>
            <div class="pf-wide pf-specs" id="productSpecificationFields"></div>
            <!-- Houtly is one shop: no location picker; products keep «ភ្នំពេញ» (owner 2026-12-22) -->
            <input type="hidden" id="productLocation" value="ភ្នំពេញ" />
            <input type="hidden" id="productProvinceCode" />
            <input type="hidden" id="productDistrictCode" />
            <input type="hidden" id="productCommuneCode" />
            <input type="hidden" id="productVillageCode" />
            <details class="post-more pf-more pf-wide">
              <summary><span>ការពិពណ៌នា និងវីដេអូ</span><span data-icon="chevronDown" data-icon-size="15"></span></summary>
              <div class="pf-grid">
                <label class="pf-f pf-wide"><span class="label">ពិពណ៌នាខ្លី</span><textarea class="field" id="productShortDesc" rows="3" wrap="off"></textarea></label>
                <label class="pf-f pf-wide"><span class="label">ពិពណ៌នាលម្អិត</span><textarea class="field" id="productDescription" rows="5" maxlength="2000"></textarea></label>
                <label class="pf-f pf-wide"><span class="label">តំណ YouTube</span><input class="field" id="productYoutubeVideoUrl" type="url" maxlength="1000" placeholder="https://www.youtube.com/watch?v=…"></label>
                <div id="productYoutubePreview" class="product-youtube-preview hidden pf-wide" aria-live="polite"></div>
              </div>
            </details>
          </div>
        </div>
        <div class="pf-foot">
          <button type="button" class="pf-bot" id="postViaTelegram" hidden><span data-icon="send" data-icon-size="16"></span><span>ផុសតាម Telegram Bot</span></button>
          <button id="productSaveNext" class="pf-next" type="submit"><span class="pf-lg">រក្សាទុក ហើយផុសមួយទៀត</span><span class="pf-sm">រក្សាទុក និងបន្ត</span></button>
          <button id="productSaveButton" class="pf-save" type="submit"><span>រក្សាទុក</span></button>
        </div>
      </form>
    </section>
  </div>
` },
    'book-post': { group: 'account', html: String.raw`
<!-- «សៀវភៅ» post / edit (Admin shops only) -->
  <div class="book-drawer-scrim" id="bookDrawerScrim"></div>
  <aside class="book-drawer" id="bookDrawer" aria-label="ផុសសៀវភៅ" aria-hidden="true" inert>
    <div class="book-drawer-head"><b id="bookDrawerTitle">ផុសសៀវភៅថ្មី</b><button type="button" class="book-x" id="bookDrawerClose" aria-label="បិទ">×</button></div>
    <div class="book-drawer-body">
      <label class="book-field"><span>ហាង</span><select id="bookShop" class="book-input" data-native-select data-user-content></select><small>ជំហានដំបូង៖ មានតែហាងរបស់ Admin ទេដែលអាចផុសសៀវភៅ</small></label>
      <div class="book-field"><span>ក្របសៀវភៅ</span>
        <div class="book-cover-edit"><div id="bookCoverPreview"></div><div class="book-cover-btns"><label class="book-ghost"><input type="file" id="bookCoverInput" accept="image/jpeg,image/png,image/webp" hidden><span>ជ្រើសរូបក្រប</span></label><button type="button" class="book-ghost" id="bookCoverClear">ប្រើពណ៌ស្វ័យប្រវត្តិ</button></div></div>
        <small>JPG / PNG / WEBP · អាចកែពេលក្រោយបាន</small></div>
      <div class="book-field"><span>ក្របក្នុងសៀវភៅ</span><small>ធីក ពេល PDF គ្មានក្រប — រូបនឹងបង្ហាញជាក្របពេលអាន</small>
        <div class="book-ic">
          <div class="book-ic-row"><label class="book-ic-tick"><input type="checkbox" id="bookFrontOn"><span>ក្របមុខ</span></label><div class="book-ic-ph" id="bookFrontPreview"></div><label class="book-ghost book-ic-pick"><input type="file" id="bookFrontInput" accept="image/jpeg,image/png,image/webp" hidden><span>រើសរូប</span></label></div>
          <div class="book-ic-row"><label class="book-ic-tick"><input type="checkbox" id="bookBackOn"><span>ក្របក្រោយ</span></label><div class="book-ic-ph" id="bookBackPreview"></div><label class="book-ghost book-ic-pick"><input type="file" id="bookBackInput" accept="image/jpeg,image/png,image/webp" hidden><span>រើសរូប</span></label></div>
        </div>
        <small>ក្របមុខ៖ បើមិនរើសរូប ប្រើរូបក្របខាងលើ · ក្របក្រោយ៖ ត្រូវរើសរូប</small></div>
      <div class="book-field"><span>អ្នកនិពន្ធ</span><small>ស្វែងរកអ្នកនិពន្ធដែលមានស្រាប់ ឬបង្កើតថ្មី (ឈ្មោះ + រូប)</small>
        <div class="book-ap" id="bookAuthorPick"></div>
        <div class="book-an" id="bookAuthorNew" hidden>
          <div class="book-an-row"><label class="book-an-photo" id="bookAuthorNewPhoto"><input type="file" id="bookAuthorNewFile" accept="image/jpeg,image/png,image/webp" hidden><span><b aria-hidden="true">＋</b><em>រូបអ្នកនិពន្ធ</em></span></label>
            <input id="bookAuthorNewName" class="book-input" maxlength="120" placeholder="ឈ្មោះអ្នកនិពន្ធ"></div>
          <small>JPG / PNG / WEBP · រូបផ្ញើទៅ Telegram ដូចរូបក្រប</small>
          <div class="book-an-acts"><button type="button" class="book-ghost" id="bookAuthorNewCancel">បោះបង់</button><button type="button" class="books-post" id="bookAuthorNewSave">បង្កើតអ្នកនិពន្ធ</button></div>
        </div></div>
      <label class="book-field"><span>ប្រភេទ (ស្លាកលើធ្នើ)</span><select id="bookCategory" class="book-input" data-native-select></select></label>
      <section class="book-field book-pricing-fields">
        <span>សិទ្ធិចូលអាន</span>
        <div class="book-access-options" role="group" aria-label="សិទ្ធិចូលអាន">
          <button type="button" class="book-access-option is-active" data-book-access-pick="free" aria-pressed="true">Free · អានឥតគិតថ្លៃ</button>
          <button type="button" class="book-access-option" data-book-access-pick="paid" aria-pressed="false">Paid · ត្រូវបង់ប្រាក់</button>
        </div>
        <select id="bookAccessType" class="book-input book-access-native" aria-hidden="true" tabindex="-1" hidden><option value="free">Free · អានឥតគិតថ្លៃ</option><option value="paid">Paid · ត្រូវបង់ប្រាក់</option></select>
        <button type="button" class="book-access-admin-open" id="bookAccessAdminOpen">⚙️ កំណត់ KHQR និងការទូទាត់</button>
        <div class="book-price-row" id="bookPaidPriceFields" hidden>
          <label><small>តម្លៃដើម (USD)</small><input class="book-input" id="bookOriginalPrice" type="number" min="0" step="0.01" placeholder="មិនចាំបាច់"></label>
          <label><small>តម្លៃលក់ (USD) *</small><input class="book-input" id="bookSalePrice" type="number" min="0" step="0.01" placeholder="0.00"></label>
        </div>
      </section>
      <div class="book-field"><span>ឯកសារ PDF តាមភាសា <em>*</em></span>
        <small>សៀវភៅមួយ អាចមាន ១ ដល់ ៣ ភាសា។ ដាក់ PDF មួយក្នុងប្លុកនីមួយៗ (មិនលើស 200MB)។ ពេលកំពុងផុស ចុច «បង្រួមចុះ» ដើម្បីធ្វើការងារផ្សេង — % បង្ហាញលើក្របសៀវភៅ (កុំបិទ ឬ reload ទំព័រ)។</small>
        <div class="book-slots" id="bookSlots"></div></div>
      <p class="book-drawer-status" id="bookDrawerStatus" role="status"></p>
    </div>
    <div class="book-drawer-foot"><button type="button" class="book-delete" id="bookDrawerDelete" hidden>លុបសៀវភៅ</button><button type="button" class="book-ghost" id="bookDrawerCancel">បោះបង់</button><button type="button" class="book-ghost" id="bookDrawerMinimize" hidden>បង្រួមចុះ</button><button type="button" class="books-post" id="bookDrawerSave" disabled><span id="bookDrawerSaveLabel">ផុសសៀវភៅ</span></button></div>
  </aside>


  <div class="modal cart-drawer library-admin-settings-drawer admin-chat-drawer" id="adminDrawer" aria-hidden="true" inert>
    <section class="cart-panel admin-chat-panel" role="dialog" aria-modal="true" aria-labelledby="libraryAdminSettingsTitle">
      <header class="admin-chat-head">
        <div class="admin-chat-heading"><span data-icon="shield" data-icon-size="18"></span><div><h2 id="libraryAdminSettingsTitle">គ្រប់គ្រងបណ្ណាល័យ</h2></div></div>
        <div class="admin-chat-head-actions">
          <button type="button" class="admin-chat-back" id="libraryAdminSettingsBack" aria-label="ត្រឡប់ទៅបញ្ជី">← បញ្ជី</button>
          <button type="button" class="cart-close" id="libraryAdminSettingsClose" aria-label="បិទ"><span data-icon="x" data-icon-size="18"></span></button>
        </div>
      </header>
      <div class="admin-chat-layout">
        <aside class="admin-chat-list-col" aria-label="ម៉ឺនុយគ្រប់គ្រងបណ្ណាល័យ">
          <nav class="admin-chat-tabs" aria-label="ផ្នែកបណ្ណាល័យ">
            <button type="button" class="admin-chat-tab is-active" data-library-admin-tab="requests"><span data-icon="receipt" data-icon-size="17"></span><span>សំណើទូទាត់</span></button>
            <button type="button" class="admin-chat-tab" data-library-admin-tab="books"><span data-icon="book-open" data-icon-size="17"></span><span>សៀវភៅ</span></button>
            <button type="button" class="admin-chat-tab" data-library-admin-tab="users"><span data-icon="users" data-icon-size="17"></span><span>អ្នកប្រើប្រាស់</span></button>
            <button type="button" class="admin-chat-tab" data-library-admin-tab="khqr"><span data-icon="qr-code" data-icon-size="17"></span><span>កំណត់ KHQR</span></button>
          </nav>
          <label class="admin-chat-search" id="libraryAdminSearchWrap"><span data-icon="search" data-icon-size="17"></span><input id="libraryAdminSearch" type="search" autocomplete="off" placeholder="ស្វែងរកសំណើទូទាត់..." aria-label="ស្វែងរកសំណើទូទាត់"></label>
          <div class="admin-chat-list" id="libraryPaymentRequests" aria-live="polite"><p class="admin-chat-empty">កំពុងផ្ទុកសំណើទូទាត់…</p></div>
        </aside>
        <section class="admin-chat-detail-col" aria-label="ព័ត៌មានលម្អិត">
          <div class="admin-chat-detail-mount" id="libraryAdminSettingsMount"></div>
        </section>
      </div>
    </section>
  </div>
` },
    'maintenance': { group: 'maintenance', html: String.raw`
<!-- Maintenance Mode Overlay -->
  <div aria-hidden="true" class="maintenance-overlay hidden" id="maintenanceOverlay">
    <div class="maintenance-glass-card">
      <div class="maintenance-gear-wrap" data-icon="settings" data-icon-size="34"></div>
      <p class="text-[10px] font-bold tracking-widest theme-accent-text">HOUTLY · SYSTEM UPDATE</p>
      <h2 class="mt-2 text-2xl font-bold">ប្រព័ន្ធកំពុងអភិវឌ្ឍន៍</h2>
      <p class="mt-3 text-xs leading-6 text-white/80" id="maintenanceOverlayMessage"></p>
      <button type="button" class="mt-6 inline-block text-[10px] text-white/60 underline" id="maintenanceAdminLogin">Admin Login</button>
    </div>
  </div>
  <div class="maintenance-admin-pill hidden" id="maintenanceAdminPill"><span data-icon="wrench" data-icon-size="14"></span> កំពុងស្ថិតក្នុងទម្រង់អភិវឌ្ឍន៍ (មើលជាមុនសម្រាប់អ្នកគ្រប់គ្រង)</div>

  <!-- Toast Area -->
` },
    'menu-shop': { group: 'account', html: String.raw`
<button hidden class="menu-action" data-action="seller-dashboard"><span id="menuStoreIcon"></span><span data-i18n="គ្រប់គ្រងហាង">គ្រប់គ្រងហាង</span></button>
            <button class="menu-action hidden" data-action="stock" data-menu-stock><span id="menuStockIcon"></span><span data-i18n="គ្រប់គ្រងស្តុក">គ្រប់គ្រងស្តុក</span></button>
` },
    'menu-admin': { group: 'account', html: String.raw`
<button class="menu-action" data-action="admin"><span id="menuAdminIcon"></span><span data-i18n="អ្នកគ្រប់គ្រង">អ្នកគ្រប់គ្រង</span></button>
` },
  };
  const groups = {};
  Object.entries(PARTS).forEach(([name, part]) => {
    const slot = document.querySelector(`[data-private-slot="${name}"]`);
    if (!slot) return;
    const template = document.createElement('template');
    template.innerHTML = part.html;
    const group = groups[part.group] ||= { mounted: true, parts: [], store: document.createDocumentFragment() };
    group.parts.push({ slot, nodes: [...template.content.children] });
    slot.after(template.content);
  });
  function attach(name = 'account') {
    const group = groups[name];
    if (!group || group.mounted) return;
    group.mounted = true;
    group.parts.forEach(part => {
      part.slot.after(...part.nodes);
      // The language may have changed while these were out of the page.
      part.nodes.forEach(node => window.SiteI18n?.apply?.(node));
    });
  }
  function detach(name = 'account') {
    const group = groups[name];
    if (!group?.mounted) return;
    group.mounted = false;
    group.parts.forEach(part => group.store.append(...part.nodes));
  }
  function byId(id) {
    const shown = document.getElementById(id);
    if (shown) return shown;
    for (const group of Object.values(groups)) { const found = group.store.getElementById(id); if (found) return found; }
    return null;
  }
  window.HoutlyPrivate = Object.freeze({ attach, detach, byId });
})();
