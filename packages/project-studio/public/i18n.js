/**
 * Tiny i18n for the studio. No build step, no framework.
 *
 * Usage:
 *   import { t, setLocale, getLocale, AVAILABLE_LOCALES } from './i18n.js';
 *   t('toolbar.export_mp4')
 *   setLocale('vi')
 *
 * Locale resolution order:
 *   1. localStorage hv.studio.locale
 *   2. navigator.language prefix ("vi" → "vi", "zh-CN" → "zh")
 *   3. DEFAULT_LOCALE = "vi"
 *
 * Strings missing in the active locale fall back to vi, then en, then the key.
 */

export const DEFAULT_LOCALE = 'vi';
export const AVAILABLE_LOCALES = ['vi', 'en', 'zh'];

const DICT = {
  vi: {
    'app.empty_pick_create': 'Chọn một dự án hoặc tạo mới',
    'app.empty_subtitle':
      'Mỗi dự án = một video HTML. Chọn mẫu để xem phong cách ban đầu, trò chuyện với AI để xây dựng nội dung, chỉnh sửa văn bản từng phân cảnh ở cột giữa và xem trực tiếp kết quả ở bên phải.',
    'app.no_project': 'chưa chọn dự án',

    'sidebar.projects': 'Dự án',
    'sidebar.new': '+ Tạo mới',
    'sidebar.collapse': 'Thu gọn thanh bên',
    'sidebar.empty_list': 'chưa có dự án nào',
    'sidebar.menu.rename': '✎ Đổi tên',
    'sidebar.menu.delete': '🗑 Xóa',
    'sidebar.rename_prompt': 'Tên dự án mới',
    'sidebar.delete_confirm': 'Xóa dự án "{name}"? Hành động này không thể hoàn tác.',

    'toolbar.template': 'Mẫu video',
    'toolbar.template_pick': 'Tùy chọn · Chọn mẫu',
    'toolbar.agent': 'AI Agent',
    'toolbar.model': 'Mô hình',
    'toolbar.agent_none': '— Không có —',
    'toolbar.agent_ready': '● Sẵn sàng',
    'toolbar.agent_install': '○ Chưa cài',
    'toolbar.export_mp4': 'Xuất MP4',

    'composer.placeholder.no_project': 'Vui lòng chọn một dự án trước…',
    'composer.placeholder.detecting_agents': 'Mô tả ý tưởng video trong khi hệ thống kiểm tra AI…',
    'composer.placeholder.no_agent': 'Cài đặt Claude Code (claude CLI) hoặc cấu hình API để trò chuyện…',
    'composer.placeholder.focus': 'Chỉ chỉnh sửa nội dung phân cảnh này (bấm ✕ trên thẻ để hủy ghim)…',
    'composer.placeholder.no_template': 'Mô tả video bạn muốn làm, hoặc dán link bài viết / repo GitHub để tạo từ đó.',
    'composer.placeholder.with_template': 'Mô tả video — nội dung, tên gọi, số liệu… hoặc dán link bài viết / repo GitHub.',
    'composer.hint': 'Cmd / Ctrl + Enter · Kéo thả / Dán tệp · Thả tệp design.md / frame.md để cố định thương hiệu + hoạt ảnh',
    'composer.send': 'Gửi',
    'composer.attach': 'Đính kèm tệp',
    'composer.focus_chip': 'Đang chỉnh sửa cảnh {order} {fid}',
    'composer.focus_clear': 'Bỏ chọn',

    'chat.empty.title': 'Gửi tin nhắn để bắt đầu',
    'chat.empty.body':
      'Nói cho AI biết bạn muốn tạo gì — thẻ tiêu đề thương hiệu, video giới thiệu nhiều cảnh, poster dữ liệu — AI sẽ tạo mã HTML tương ứng.',
    'chat.summary.form_submitted': '📋 Đã gửi biểu mẫu',
    'chat.summary.confirm_generate': '✓ Bắt đầu tạo',
    'chat.summary.confirm_edit': '✏️ Chỉnh sửa',
    'chat.thinking': 'AI đang suy nghĩ',
    'chat.still_generating': '⏳ Dự án này đang được tạo trong nền — kết quả sẽ xuất hiện ở đây khi hoàn tất (bấm tải lại để làm mới).',
    'chat.placeholder.gen_html': '📄 *đang tạo mã HTML…*',
    'chat.placeholder.plan_graph': '🧭 *đang lập kịch bản phân cảnh…*',
    'chat.empty_reply':
      '⚠️ AI trả về phản hồi trống. Hãy thử diễn đạt lại yêu cầu — ví dụ: tên thương hiệu / chủ đề / 1-2 chi tiết cụ thể, hoặc dạng khung hình bạn muốn.',

    'preview.placeholder.pick_project': 'Vui lòng chọn một dự án trước.',
    'preview.placeholder.pick_template':
      'Gửi tin nhắn để AI tạo bản HTML đầu tiên.<br>Hoặc chọn một mẫu ở trên cùng để bắt đầu nhanh.',
    'preview.edit_text_on': '✓ Hoàn tất sửa chữ',
    'preview.edit_text_off': '✎ Sửa chữ trực tiếp',
    'preview.edit_text_title': 'Nhấp vào chữ trên khung hình để sửa',
    'preview.edit_text_done_title': 'Hoàn tất chỉnh sửa',
    'preview.reload': '↻ Tải lại bản xem trước',
    'preview.no_hv_text': 'Phân cảnh này không có trường chữ cho phép sửa (HTML thiếu data-hv-text).',

    'frames.label': 'Phân cảnh',
    'frames.view_graph': 'Xem sơ đồ',
    'frames.enhance': '⚡ Remotion',
    'frames.enhance_hint': 'Render phân cảnh dữ liệu này bằng Remotion (số nhảy, thanh tăng trưởng)',
    'frames.enhanced_revert': '⚡ Remotion ✓ (Khôi phục)',
    'frames.enhancing': '⚡ {pct}%…',
    'enhance.done': '⚡ Phân cảnh đã được render bằng Remotion',
    'enhance.failed': '⚡ Render Remotion thất bại: {message}',

    'text_pane.title': 'Văn bản phân cảnh',
    'text_pane.no_project': 'Chưa chọn dự án.',
    'text_pane.empty_with_frames':
      'Phân cảnh này không có chữ cho phép sửa. Chuyển sang cảnh khác hoặc bấm ✎ Sửa chữ trực tiếp trên khung hình.',
    'text_pane.empty_no_frames':
      'Chưa có trường văn bản nào. Hãy gửi tin nhắn để AI tạo video, các trường chữ của từng cảnh sẽ hiện ở đây.',
    'text_pane.collapse': 'Thu gọn bảng',
    'text_pane.save_state.idle': '—',
    'text_pane.save_state.typing': 'đang nhập…',
    'text_pane.save_state.saving': 'đang lưu…',
    'text_pane.save_state.saved': 'đã lưu',
    'text_pane.save_state.error': 'lỗi',

    'export.starting': '⏵ Bắt đầu xuất video MP4…',
    'export.button_running': '⏵ {pct}% · {stage}',
    'export.done_seconds': '✓ Đã xuất MP4 thành công · {seconds}',
    'export.done_no_seconds': '✓ Đã xuất MP4 thành công',
    'export.failed': '⚠️ Xuất video thất bại: {message}',
    'export.stream_interrupted': 'Tiến trình xuất bị gián đoạn: {message}',
    'export.failed_short': 'Xuất thất bại: {message}',
    'export.title': '🎬 Video MP4 đã sẵn sàng',
    'export.reveal': 'Mở thư mục chứa file',
    'export.copy_path': 'Sao chép đường dẫn',
    'export.copied': 'Đã sao chép đường dẫn',
    'export.copy_failed': 'Sao chép thất bại: {message}',
    'export.reveal_failed': 'Mở file thất bại: {message}',

    'soundtrack.title': '🎵 Thêm nhạc nền & Lồng tiếng AI',
    'soundtrack.summary_sub': 'Tạo nhạc AI + giọng đọc tiếng Việt Edge-TTS, tự động lồng vào video',
    'soundtrack.optional': 'tùy chọn',
    'soundtrack.hint': 'Nhạc nền + lời thuyết minh sẽ được ghép vào MP4 khi xuất.',
    'soundtrack.music_label': 'Nhạc nền',
    'soundtrack.music_placeholder': 'Chọn phong cách ở trên, hoặc tự mô tả thể loại, cảm xúc, nhịp điệu…',
    'soundtrack.preset_energetic': 'Sôi động',
    'soundtrack.preset_calm': 'Thư giãn',
    'soundtrack.preset_tech': 'Công nghệ',
    'soundtrack.preset_narrative': 'Kể chuyện',
    'soundtrack.preset_minimal': 'Tối giản',
    'soundtrack.preset_epic': 'Hùng tráng',
    'soundtrack.narration_label': 'Lời thuyết minh / Lồng tiếng',
    'soundtrack.step_write': 'Bước 1 · Soạn kịch bản lời đọc',
    'soundtrack.step_voice': 'Bước 2 · Tạo giọng đọc AI (Audio)',
    'soundtrack.editing_frame': '· đang chỉnh sửa cảnh {n}/{total}',
    'soundtrack.draft_frame': '✨ AI viết lời cảnh này',
    'soundtrack.draft_all': '✨ AI viết lời tất cả cảnh',
    'soundtrack.gen_music': '🎵 Tạo nhạc nền',
    'soundtrack.gen_narration': '🎙 Tổng hợp giọng đọc',
    'soundtrack.empty_music': 'Vui lòng chọn hoặc mô tả phong cách âm nhạc trước.',
    'soundtrack.empty_narration': 'Vui lòng nhập lời đọc thuyết minh trước (bấm ✨ để AI viết mẫu).',
    'soundtrack.frame_word': 'Cảnh',
    'soundtrack.total_word': 'Tổng thời lượng',
    'soundtrack.drafting': 'Đang soạn thảo…',
    'soundtrack.draft_need_frames': 'Vui lòng tạo video trước',
    'soundtrack.draft_failed': '⚠️ Soạn lời thất bại: {message}',
    'soundtrack.narration_placeholder': 'Mỗi cảnh một câu thuyết minh — bấm ✨ để AI trích xuất từ video (để trống nếu không muốn lồng tiếng)',
    'soundtrack.voice_label': 'Giọng đọc',
    'soundtrack.voice_male_warm': 'Nữ · Hoài My (Truyền cảm)',
    'soundtrack.voice_male_pro': 'Nam · Nam Minh (Trầm ấm)',
    'soundtrack.voice_male_deep': 'English · Jenny (Nữ)',
    'soundtrack.voice_female_anchor': 'English · Guy (Nam)',
    'soundtrack.voice_female_mature': 'Nữ · Chín chắn',
    'soundtrack.voice_female_sweet': 'Nữ · Ngọt ngào',
    'soundtrack.fit_durations': '⇄ Khớp thời lượng theo lời đọc',
    'soundtrack.fit_hint': 'Tự động chỉnh lại thời lượng mỗi cảnh vừa khít độ dài câu thuyết minh',
    'soundtrack.fitting': 'Đang điều chỉnh…',
    'soundtrack.fitted': '✓ Đã khớp thời lượng theo lời đọc · Tổng cộng {sec}s',
    'soundtrack.fit_failed': 'Không thể điều chỉnh thời lượng',
    'soundtrack.music_volume': 'Âm lượng nhạc',
    'soundtrack.narration_volume': 'Âm lượng giọng đọc',
    'soundtrack.generate': 'Tạo âm thanh',
    'soundtrack.generating': 'Đang tạo âm thanh…',
    'soundtrack.clear': 'Xóa',
    'soundtrack.starting': '⏵ Đang tạo âm thanh…',
    'soundtrack.progress_music': '⏵ Đang tạo nhạc nền…',
    'soundtrack.progress_narration': '⏵ Đang tổng hợp giọng đọc Edge-TTS…',
    'soundtrack.done': '✓ Âm thanh đã sẵn sàng — sẽ tự động lồng vào khi xuất video',
    'soundtrack.failed': '⚠️ Tạo âm thanh thất bại: {message}',
    'soundtrack.music_ready': 'Nhạc nền',
    'soundtrack.narration_ready': 'Thuyết minh',
    'soundtrack.empty': 'Vui lòng nhập mô tả nhạc hoặc lời đọc thuyết minh trước.',

    'graph.title': 'Sơ đồ nội dung',
    'graph.download': '⬇ Tải về JSON',
    'graph.close': '✕',
    'graph.empty': '(dự án chưa có sơ đồ nội dung)',
    'graph.error': 'Lỗi tải sơ đồ: {message}',

    'gallery.title': 'Chọn mẫu thiết kế',
    'gallery.close': '✕',

    'modal.new.title': 'Tạo dự án mới',
    'modal.new.name_label': 'Tên dự án',
    'modal.new.name_placeholder': 'Ví dụ: video ra mắt sản phẩm mới',
    'modal.new.intent_label': 'Mô tả mục tiêu (tùy chọn)',
    'modal.new.intent_placeholder': 'Một câu tóm tắt nội dung chính của video này',
    'modal.new.cancel': 'Hủy',
    'modal.new.create': 'Tạo dự án',
    'modal.new.name_required': 'Tên dự án không được để trống',
    'modal.new.created': 'Đã tạo dự án "{name}"',
    'modal.new.failed': 'Tạo dự án thất bại',

    'language.label': 'Ngôn ngữ',

    'settings.title': 'Cài đặt',
    'settings.tab.agent': 'AI Agent',
    'settings.tab.audio': 'Âm thanh (Edge-TTS)',
    'settings.tab.language': 'Ngôn ngữ giao diện',
    'settings.tab.about': 'Giới thiệu',

    'settings.audio.title': 'Giọng đọc Edge-TTS & Nhạc nền',
    'settings.audio.subtitle': 'Cấu hình cổng dịch vụ giọng đọc Edge-TTS (9router) và API nhạc nền.',
    'settings.audio.loading': 'Đang kiểm tra…',
    'settings.audio.api_key': 'API Key (Tùy chọn / 9router)',
    'settings.audio.api_key_placeholder': 'Nhập API key nếu cổng 9router yêu cầu xác thực',
    'settings.audio.region': 'Cổng dịch vụ TTS',
    'settings.audio.region_intl': '🌐 9router cục bộ · http://192.168.68.18:20128/v1',
    'settings.audio.region_cn': '🌐 Localhost · http://127.0.0.1:20128/v1',
    'settings.audio.base_url': 'Base URL',
    'settings.audio.save': 'Lưu cấu hình',
    'settings.audio.clear': 'Xóa',
    'settings.audio.configured': '✓ Đã kết nối · {key} · từ {source}',
    'settings.audio.not_configured': 'Đang dùng cấu hình mặc định: http://192.168.68.18:20128/v1',
    'settings.audio.source_config': 'Cài đặt',
    'settings.audio.source_env': 'biến môi trường',
    'settings.audio.saving': 'Đang lưu…',
    'settings.audio.saved': '✓ Đã lưu',
    'settings.audio.save_failed': 'Lưu thất bại: {message}',
    'settings.audio.need_key': 'Vui lòng nhập cấu hình trước.',
    'settings.audio.hint': 'Giọng đọc tiếng Việt (Hoài My, Nam Minh) được xử lý trực tiếp qua 9router Edge-TTS nhanh chóng và tự nhiên.',

    'settings.agent.title': 'AI Agent',
    'settings.agent.subtitle': 'Chọn công cụ AI chuyển đổi yêu cầu của bạn thành mã video HTML.',
    'settings.agent.mode.local': 'CLI cục bộ',
    'settings.agent.mode.byok': 'API Trực tiếp (BYOK)',
    'settings.agent.detected': 'Agent đã phát hiện ({count})',
    'settings.agent.test': 'Kiểm tra',
    'settings.agent.testing': 'Đang kiểm tra…',
    'settings.agent.test_ok': 'OK · {ms}ms · {bytes}B',
    'settings.agent.test_fail': 'Thất bại: {message}',
    'settings.agent.empty_reply': 'Thất bại: Agent trả về rỗng',
    'settings.agent.use': 'Sử dụng',
    'settings.agent.in_use': 'Đang dùng',
    'settings.agent.unavailable': 'Chưa cài đặt',
    'agent.sign_in': 'Đăng nhập',
    'agent.signing_in': 'Đang đăng nhập…',
    'agent.signed_in': '✓ Đã đăng nhập',
    'agent.sign_in_failed': 'Đăng nhập thất bại',
    'agent.recommended': 'Khuyên dùng · 1 đăng nhập, nhiều mô hình',
    'settings.agent.byok.intro': 'Sử dụng API key Anthropic / OpenRouter / 9router. Đọc từ biến môi trường:',
    'settings.agent.byok.env_key': 'ANTHROPIC_API_KEY hoặc ANTHROPIC_AUTH_TOKEN',
    'settings.agent.byok.env_base': 'ANTHROPIC_BASE_URL (mặc định: http://127.0.0.1:20128/v1)',
    'settings.agent.rescan': '↻ Quét lại',
    'settings.agent.rescanned': 'Đã quét lại',

    'settings.language.title': 'Ngôn ngữ giao diện',
    'settings.language.subtitle': 'Chọn ngôn ngữ hiển thị trong Studio. Thay đổi có hiệu lực ngay lập tức.',
    'settings.language.vi': 'Tiếng Việt',
    'settings.language.en': 'English',
    'settings.language.zh': '中文',
    'settings.language.vi_sub': 'VI',
    'settings.language.en_sub': 'EN',
    'settings.language.zh_sub': 'ZH-CN',

    'settings.about.title': 'Giới thiệu',
    'settings.about.subtitle': 'html-video — Nền tảng mã nguồn mở biến HTML thành Video động cho AI Coding Agents.',
    'settings.about.version': 'Phiên bản',
    'settings.about.repo': 'Mã nguồn GitHub',
    'settings.about.discord': 'Cộng đồng Discord',
    'settings.about.license': 'Giấy phép',
    'settings.about.related': 'Dự án liên quan',

    'toolbar.settings': 'Cài đặt',

    'tpl_preview.cancel': 'Hủy',
    'tpl_preview.use': 'Dùng mẫu này',
    'tpl_preview.replace_confirm': 'Thay đổi mẫu hiện tại thành "{name}"? Nội dung hiện tại vẫn được giữ nguyên — AI sẽ xây dựng lại theo mẫu mới trong lần trò chuyện tiếp theo.',
    'tpl_preview.applied': 'Đã chọn mẫu: {name}',
    'tpl_preview.fps_dur': '{fps}fps · {duration}s · {aspect}',
    'tpl_preview.source_skill': 'Chuyển thể từ',
    'tpl_preview.source_origin': 'Nguồn gốc thiết kế',
    'tpl_preview.source_license': 'Giấy phép',
  },

  en: {
    'app.empty_pick_create': 'Pick or create a project',
    'app.empty_subtitle':
      'Each project = one HTML video. Choose a template to see the visual baseline, chat with your agent to drive the content, edit per-frame text in the middle column, see the result on the right.',
    'app.no_project': 'no project',

    'sidebar.projects': 'Projects',
    'sidebar.new': '+ New',
    'sidebar.collapse': 'Collapse sidebar',
    'sidebar.empty_list': 'no projects yet',
    'sidebar.menu.rename': '✎ Rename',
    'sidebar.menu.delete': '🗑 Delete',
    'sidebar.rename_prompt': 'New project name',
    'sidebar.delete_confirm': 'Delete "{name}"? This cannot be undone.',

    'toolbar.template': 'Template',
    'toolbar.template_pick': 'Optional · Pick template',
    'toolbar.agent': 'Agent',
    'toolbar.model': 'Model',
    'toolbar.agent_none': '— none —',
    'toolbar.agent_ready': '● ready',
    'toolbar.agent_install': '○ install',
    'toolbar.export_mp4': 'Export MP4',

    'composer.placeholder.no_project': 'Pick a project first…',
    'composer.placeholder.detecting_agents': 'Describe the video while we check for agents…',
    'composer.placeholder.no_agent': 'Install Claude Code (claude CLI) to enable chat…',
    'composer.placeholder.focus':
      'Edit only this frame (click ✕ on the chip above to release)…',
    'composer.placeholder.no_template':
      'Describe a video, or paste an article link / GitHub repo to build one from it.',
    'composer.placeholder.with_template': 'Describe the video — content, names, data… or paste an article link / GitHub repo.',
    'composer.hint': 'Cmd / Ctrl + Enter · drag / paste files · drop a design.md / frame.md to lock brand + motion',
    'composer.send': 'Send',
    'composer.attach': 'Attach file',
    'composer.focus_chip': 'Editing only frame {order} {fid}',
    'composer.focus_clear': 'Clear focus',

    'chat.empty.title': 'Send a message to start',
    'chat.empty.body':
      'Tell the agent what you want — a single brand card, a multi-frame teaser, a data poster — and it will scaffold the HTML.',
    'chat.summary.form_submitted': '📋 Form submitted',
    'chat.summary.confirm_generate': '✓ Generate',
    'chat.summary.confirm_edit': '✏️ Edit',
    'chat.thinking': 'agent thinking',
    'chat.still_generating': '⏳ This project is still generating in the background — its result will appear here when done (reload preview to refresh).',
    'chat.placeholder.gen_html': '📄 *generating HTML…*',
    'chat.placeholder.plan_graph': '🧭 *planning storyboard…*',
    'chat.empty_reply':
      '⚠️ The agent returned an empty reply. Try rephrasing your request — e.g. tell it the brand / topic / 1-2 concrete details, or which kind of frame you want first.',

    'preview.placeholder.pick_project': 'Pick a project first.',
    'preview.placeholder.pick_template':
      'Send a chat to generate the first HTML.<br>Or pick a template up top for a quick start.',
    'preview.edit_text_on': '✓ Done editing',
    'preview.edit_text_off': '✎ Edit text',
    'preview.edit_text_title': 'Click any text in the preview to edit',
    'preview.edit_text_done_title': 'Finish editing',
    'preview.reload': '↻ Reload preview',
    'preview.no_hv_text':
      'This frame has no editable text (HTML missing data-hv-text).',

    'frames.label': 'Frames',
    'frames.view_graph': 'View graph',
    'frames.enhance': '⚡ Remotion',
    'frames.enhance_hint': 'Render this data frame natively with Remotion (numbers roll, bars grow)',
    'frames.enhanced_revert': '⚡ Remotion ✓ (revert)',
    'frames.enhancing': '⚡ {pct}%…',
    'enhance.done': '⚡ Frame rendered with Remotion',
    'enhance.failed': '⚡ Remotion failed: {message}',

    'text_pane.title': 'Frame text',
    'text_pane.no_project': 'No project.',
    'text_pane.empty_with_frames':
      'No editable text on this frame. Switch to another frame, or click ✎ Edit text on the canvas.',
    'text_pane.empty_no_frames':
      'No editable text yet. Send a chat to generate the first version of the HTML, then per-frame text fields appear here.',
    'text_pane.collapse': 'Collapse panel',
    'text_pane.save_state.idle': '—',
    'text_pane.save_state.typing': 'typing…',
    'text_pane.save_state.saving': 'saving…',
    'text_pane.save_state.saved': 'saved',
    'text_pane.save_state.error': 'error',

    'export.starting': '⏵ Starting MP4 export…',
    'export.button_running': '⏵ {pct}% · {stage}',
    'export.done_seconds': '✓ MP4 exported · {seconds}',
    'export.done_no_seconds': '✓ MP4 exported',
    'export.failed': '⚠️ Export failed: {message}',
    'export.stream_interrupted': 'Export stream interrupted: {message}',
    'export.failed_short': 'Export failed: {message}',
    'export.title': '🎬 MP4 ready',
    'export.reveal': 'Reveal in File Explorer',
    'export.copy_path': 'Copy path',
    'export.copied': 'Path copied',
    'export.copy_failed': 'Copy failed: {message}',
    'export.reveal_failed': 'Open failed: {message}',

    'soundtrack.title': '🎵 Add background music & narration',
    'soundtrack.summary_sub': 'AI music + voiceover, mixed into your export',
    'soundtrack.optional': 'optional',
    'soundtrack.hint': 'Background music + narration, mixed into the MP4 on export.',
    'soundtrack.music_label': 'Background music',
    'soundtrack.music_placeholder': 'Pick a style above, or describe your own — genre, mood, tempo',
    'soundtrack.preset_energetic': 'Energetic',
    'soundtrack.preset_calm': 'Calm',
    'soundtrack.preset_tech': 'Tech',
    'soundtrack.preset_narrative': 'Narrative',
    'soundtrack.preset_minimal': 'Minimal',
    'soundtrack.preset_epic': 'Epic',
    'soundtrack.narration_label': 'Narration / voiceover',
    'soundtrack.step_write': 'Write the script (text)',
    'soundtrack.step_voice': 'Synthesize the voice (audio)',
    'soundtrack.editing_frame': '· editing frame {n}/{total}',
    'soundtrack.draft_frame': '✨ Draft this frame',
    'soundtrack.draft_all': '✨ Draft all frames',
    'soundtrack.gen_music': '🎵 Generate music',
    'soundtrack.gen_narration': '🎙 Synthesize voiceover',
    'soundtrack.empty_music': 'Pick or describe a music style first.',
    'soundtrack.empty_narration': 'Add narration text first (✨ to draft it).',
    'soundtrack.frame_word': 'Frame',
    'soundtrack.total_word': 'Total',
    'soundtrack.drafting': 'Drafting…',
    'soundtrack.draft_need_frames': 'Generate the video first',
    'soundtrack.draft_failed': '⚠️ Draft failed: {message}',
    'soundtrack.narration_placeholder': 'One line per frame — click ✨ to draft from the video (leave empty for none)',
    'soundtrack.voice_label': 'Voice',
    'soundtrack.voice_male_warm': 'Female · Hoai My (Vietnamese)',
    'soundtrack.voice_male_pro': 'Male · Nam Minh (Vietnamese)',
    'soundtrack.voice_male_deep': 'Female · Jenny (US English)',
    'soundtrack.voice_female_anchor': 'Male · Guy (US English)',
    'soundtrack.voice_female_mature': 'Female · Mature',
    'soundtrack.voice_female_sweet': 'Female · Sweet',
    'soundtrack.fit_durations': '⇄ Fit timing to narration',
    'soundtrack.fit_hint': 'Re-pace each frame by how much narration it has',
    'soundtrack.fitting': 'Fitting…',
    'soundtrack.fitted': '✓ Frame timing fit to narration · {sec}s total',
    'soundtrack.fit_failed': 'Could not fit timing',
    'soundtrack.music_volume': 'Music volume',
    'soundtrack.narration_volume': 'Narration volume',
    'soundtrack.generate': 'Generate soundtrack',
    'soundtrack.generating': 'Generating…',
    'soundtrack.clear': 'Clear',
    'soundtrack.starting': '⏵ Generating soundtrack…',
    'soundtrack.progress_music': '⏵ Generating background music…',
    'soundtrack.progress_narration': '⏵ Generating narration…',
    'soundtrack.done': '✓ Soundtrack ready — it will be mixed in on export',
    'soundtrack.failed': '⚠️ Soundtrack failed: {message}',
    'soundtrack.music_ready': 'Music',
    'soundtrack.narration_ready': 'Narration',
    'soundtrack.empty': 'Enter a music prompt and/or narration text first.',

    'graph.title': 'Content graph',
    'graph.download': '⬇ Download JSON',
    'graph.close': '✕',
    'graph.empty': '(no graph for this project)',
    'graph.error': 'error loading graph: {message}',

    'gallery.title': 'Pick a template',
    'gallery.close': '✕',

    'modal.new.title': 'New project',
    'modal.new.name_label': 'Name',
    'modal.new.name_placeholder': 'e.g. nexu-io launch teaser',
    'modal.new.intent_label': 'Intent (optional)',
    'modal.new.intent_placeholder': 'A one-line description of what this video is about',
    'modal.new.cancel': 'Cancel',
    'modal.new.create': 'Create',
    'modal.new.name_required': 'Name is required',
    'modal.new.created': 'Created "{name}"',
    'modal.new.failed': 'Failed to create project',

    'language.label': 'Language',

    'settings.title': 'Settings',
    'settings.tab.agent': 'Agent',
    'settings.tab.audio': 'Audio (Edge-TTS)',
    'settings.tab.language': 'Language',
    'settings.tab.about': 'About',

    'settings.audio.title': 'Audio · Edge-TTS & Music',
    'settings.audio.subtitle': 'Endpoint settings for Edge-TTS voice synthesis (9router) and soundtrack generation.',
    'settings.audio.loading': 'Checking…',
    'settings.audio.api_key': 'API key (Optional / 9router)',
    'settings.audio.api_key_placeholder': 'Enter API key if 9router authentication is enabled',
    'settings.audio.region': 'TTS Endpoint',
    'settings.audio.region_intl': '🌐 Local 9router · http://192.168.68.18:20128/v1',
    'settings.audio.region_cn': '🌐 Localhost · http://127.0.0.1:20128/v1',
    'settings.audio.base_url': 'Base URL',
    'settings.audio.save': 'Save',
    'settings.audio.clear': 'Clear',
    'settings.audio.configured': '✓ Configured · {key} · from {source}',
    'settings.audio.not_configured': 'Using default endpoint: http://192.168.68.18:20128/v1',
    'settings.audio.source_config': 'Settings',
    'settings.audio.source_env': 'environment',
    'settings.audio.saving': 'Saving…',
    'settings.audio.saved': '✓ Saved',
    'settings.audio.save_failed': 'Save failed: {message}',
    'settings.audio.need_key': 'Enter a valid URL or key first.',
    'settings.audio.hint': 'Edge-TTS produces natural Vietnamese and multilingual speech directly through 9router.',

    'settings.agent.title': 'Agent',
    'settings.agent.subtitle': 'Pick the runtime that turns your chat into HTML.',
    'settings.agent.mode.local': 'Local CLI',
    'settings.agent.mode.byok': 'BYOK (API)',
    'settings.agent.detected': 'Detected agents ({count})',
    'settings.agent.test': 'Test',
    'settings.agent.testing': 'Testing…',
    'settings.agent.test_ok': 'OK · {ms}ms · {bytes}B',
    'settings.agent.test_fail': 'Failed: {message}',
    'settings.agent.empty_reply': 'Failed: agent returned an empty reply',
    'settings.agent.use': 'Use',
    'settings.agent.in_use': 'In use',
    'settings.agent.unavailable': 'Not installed',
    'agent.sign_in': 'Sign in',
    'agent.signing_in': 'Signing in…',
    'agent.signed_in': '✓ Signed in',
    'agent.sign_in_failed': 'Sign-in failed',
    'agent.recommended': 'Recommended · one login, many models',
    'settings.agent.byok.intro': 'Use your own Anthropic / OpenRouter / 9router API key. Reads from environment:',
    'settings.agent.byok.env_key': 'ANTHROPIC_API_KEY or ANTHROPIC_AUTH_TOKEN',
    'settings.agent.byok.env_base': 'ANTHROPIC_BASE_URL (optional, defaults to http://127.0.0.1:20128/v1)',
    'settings.agent.rescan': '↻ Rescan',
    'settings.agent.rescanned': 'Rescanned',

    'settings.language.title': 'Language',
    'settings.language.subtitle': 'Studio interface language. Re-renders instantly.',
    'settings.language.vi': 'Tiếng Việt',
    'settings.language.en': 'English',
    'settings.language.zh': '中文',
    'settings.language.vi_sub': 'VI',
    'settings.language.en_sub': 'EN',
    'settings.language.zh_sub': 'ZH-CN',

    'settings.about.title': 'About',
    'settings.about.subtitle': 'html-video — open-source HTML→Video meta-layer for coding agents.',
    'settings.about.version': 'Version',
    'settings.about.repo': 'Repo',
    'settings.about.discord': 'Discord',
    'settings.about.license': 'License',
    'settings.about.related': 'Related',

    'toolbar.settings': 'Settings',

    'tpl_preview.cancel': 'Cancel',
    'tpl_preview.use': 'Use this template',
    'tpl_preview.replace_confirm': 'Replace current template with "{name}"? Existing preview content stays put — the agent can rebuild on next chat.',
    'tpl_preview.applied': 'Template: {name}',
    'tpl_preview.fps_dur': '{fps}fps · {duration}s · {aspect}',
    'tpl_preview.source_skill': 'Adapted from',
    'tpl_preview.source_origin': 'Design lineage',
    'tpl_preview.source_license': 'License',
  },

  zh: {
    'app.empty_pick_create': '挑一个项目或新建',
    'app.empty_subtitle':
      '每个项目 = 一个 HTML 视频。挑一个模板看视觉基线、跟 agent 聊驱动内容、在中间栏改逐帧文字、右边看效果。',
    'app.no_project': '未选项目',

    'sidebar.projects': '项目',
    'sidebar.new': '+ 新建',
    'sidebar.collapse': '收起侧栏',
    'sidebar.empty_list': '还没有项目',
    'sidebar.menu.rename': '✎ 重命名',
    'sidebar.menu.delete': '🗑 删除',
    'sidebar.rename_prompt': '新项目名',
    'sidebar.delete_confirm': '删除 "{name}"？此操作不可撤销。',

    'toolbar.template': '模板',
    'toolbar.template_pick': '可选 · 挑模板',
    'toolbar.agent': 'Agent',
    'toolbar.model': '模型',
    'toolbar.agent_none': '— 无 —',
    'toolbar.agent_ready': '● 就绪',
    'toolbar.agent_install': '○ 待装',
    'toolbar.export_mp4': '导出 MP4',

    'composer.placeholder.no_project': '先选一个项目…',
    'composer.placeholder.detecting_agents': '描述视频（正在探测 agent）…',
    'composer.placeholder.no_agent': '装 claude CLI 后即可聊天…',
    'composer.placeholder.focus': '只修改这一帧的内容（点掉上方芯片可恢复整片）…',
    'composer.placeholder.no_template': '描述视频，或粘一个文章链接 / GitHub repo 据此生成。',
    'composer.placeholder.with_template': '描述视频 — 内容、名字、数据…或粘文章链接 / GitHub repo。',
    'composer.hint': 'Cmd / Ctrl + Enter · 拖拽 / 粘贴文件 · 拖入 design.md / frame.md 锁定品牌+动效',
    'composer.send': '发送',
    'composer.attach': '附加文件',
    'composer.focus_chip': '仅修改第 {order} 帧 {fid}',
    'composer.focus_clear': '清除',

    'chat.empty.title': '发条消息开始',
    'chat.empty.body':
      '告诉 agent 想做什么 — 单帧标题卡、多帧预告片、数据大字报 — 它会搭出 HTML。',
    'chat.summary.form_submitted': '📋 提交了表单',
    'chat.summary.confirm_generate': '✓ 确认生成',
    'chat.summary.confirm_edit': '✏️ 改一下',
    'chat.thinking': 'agent 思考中',
    'chat.still_generating': '⏳ 这个项目仍在后台生成中 —— 完成后结果会出现在这里（点重载预览可刷新）。',
    'chat.placeholder.gen_html': '📄 *正在生成 HTML…*',
    'chat.placeholder.plan_graph': '🧭 *规划故事板…*',
    'chat.empty_reply':
      '⚠️ Agent 返回为空。试着重新表述 — 比如告诉它品牌 / 主题 / 1-2 个具体点，或者你想要什么类型的帧。',

    'preview.placeholder.pick_project': '先选一个项目。',
    'preview.placeholder.pick_template':
      '发一条消息让 agent 生成第一版 HTML。<br>或上方挑一个模板快开。',
    'preview.edit_text_on': '✓ 完成编辑',
    'preview.edit_text_off': '✎ 编辑文字',
    'preview.edit_text_title': '点画面里的文字直接修改',
    'preview.edit_text_done_title': '完成编辑',
    'preview.reload': '↻ 重载预览',
    'preview.no_hv_text': '当前帧没有可编辑的文字（HTML 缺 data-hv-text 标签）。',

    'frames.label': '分镜',
    'frames.view_graph': '看图谱',
    'frames.enhance': '⚡ Remotion',
    'frames.enhance_hint': '用原生 Remotion 渲染这个数据帧（数字滚动、柱子生长）',
    'frames.enhanced_revert': '⚡ Remotion ✓（还原）',
    'frames.enhancing': '⚡ {pct}%…',
    'enhance.done': '⚡ 该帧已用 Remotion 渲染',
    'enhance.failed': '⚡ Remotion 失败：{message}',

    'text_pane.title': '帧文字',
    'text_pane.no_project': '无项目。',
    'text_pane.empty_with_frames':
      '当前帧没有可编辑文字。切到别的帧，或在画面里点 ✎ 编辑文字。',
    'text_pane.empty_no_frames':
      '还没有可编辑的字段。发一条消息生成第一版 HTML，逐帧字段会出现在这里。',
    'text_pane.collapse': '收起面板',
    'text_pane.save_state.idle': '—',
    'text_pane.save_state.typing': '输入中…',
    'text_pane.save_state.saving': '保存中…',
    'text_pane.save_state.saved': '已保存',
    'text_pane.save_state.error': '错误',

    'export.starting': '⏵ 开始导出 MP4…',
    'export.button_running': '⏵ {pct}% · {stage}',
    'export.done_seconds': '✓ MP4 已导出 · {seconds}',
    'export.done_no_seconds': '✓ MP4 已导出',
    'export.failed': '⚠️ 导出失败：{message}',
    'export.stream_interrupted': '导出流中断：{message}',
    'export.failed_short': '导出失败：{message}',
    'export.title': '🎬 MP4 已就绪',
    'export.reveal': '在资源管理器中显示',
    'export.copy_path': '复制路径',
    'export.copied': '已复制路径',
    'export.copy_failed': '复制失败：{message}',
    'export.reveal_failed': '打开失败：{message}',

    'soundtrack.title': '🎵 添加背景音乐和配音',
    'soundtrack.summary_sub': 'AI 配乐 + 旁白，导出时自动混入',
    'soundtrack.optional': '可选',
    'soundtrack.hint': '背景音乐 + 旁白，导出时混入 MP4。',
    'soundtrack.music_label': '背景音乐',
    'soundtrack.music_placeholder': '选上面的风格，或自己描述 —— 风格、情绪、节奏',
    'soundtrack.preset_energetic': '动感',
    'soundtrack.preset_calm': '舒缓',
    'soundtrack.preset_tech': '科技',
    'soundtrack.preset_narrative': '叙事',
    'soundtrack.preset_minimal': '极简',
    'soundtrack.preset_epic': '史诗',
    'soundtrack.narration_label': '旁白 / 配音',
    'soundtrack.step_write': '第一步 · 写旁白文字',
    'soundtrack.step_voice': '第二步 · 合成配音（音频）',
    'soundtrack.editing_frame': '· 正在编辑第 {n}/{total} 帧',
    'soundtrack.draft_frame': '✨ AI 起草本页',
    'soundtrack.draft_all': '✨ AI 起草全部',
    'soundtrack.gen_music': '🎵 生成配乐',
    'soundtrack.gen_narration': '🎙 合成配音',
    'soundtrack.empty_music': '请先选或描述一个音乐风格。',
    'soundtrack.empty_narration': '请先填旁白文字（点 ✨ 可让 AI 起草）。',
    'soundtrack.frame_word': '画面',
    'soundtrack.total_word': '总时长',
    'soundtrack.drafting': '生成中…',
    'soundtrack.draft_need_frames': '请先生成视频',
    'soundtrack.draft_failed': '⚠️ 生成失败：{message}',
    'soundtrack.narration_placeholder': '每帧一句——点 ✨ 根据视频生成（留空则不加）',
    'soundtrack.voice_label': '音色',
    'soundtrack.voice_male_warm': '女声 · Hoai My (越南语)',
    'soundtrack.voice_male_pro': '男声 · Nam Minh (越南语)',
    'soundtrack.voice_male_deep': '女声 · Jenny (英语)',
    'soundtrack.voice_female_anchor': '男声 · Guy (英语)',
    'soundtrack.voice_female_mature': '女声 · 御姐',
    'soundtrack.voice_female_sweet': '女声 · 甜美',
    'soundtrack.fit_durations': '⇄ 时长适配配音',
    'soundtrack.fit_hint': '按每帧旁白长短重新分配各帧时长',
    'soundtrack.fitting': '适配中…',
    'soundtrack.fitted': '✓ 帧时长已适配配音 · 共 {sec}s',
    'soundtrack.fit_failed': '适配失败',
    'soundtrack.music_volume': '音乐音量',
    'soundtrack.narration_volume': '旁白音量',
    'soundtrack.generate': '生成配乐',
    'soundtrack.generating': '生成中…',
    'soundtrack.clear': '清除',
    'soundtrack.starting': '⏵ 正在生成配乐…',
    'soundtrack.progress_music': '⏵ 正在生成背景音乐…',
    'soundtrack.progress_narration': '⏵ 正在生成旁白…',
    'soundtrack.done': '✓ 配乐就绪 —— 导出时会自动混入',
    'soundtrack.failed': '⚠️ 配乐失败：{message}',
    'soundtrack.music_ready': '音乐',
    'soundtrack.narration_ready': '旁白',
    'soundtrack.empty': '请先填写音乐提示词或旁白文字。',

    'graph.title': '内容图谱',
    'graph.download': '⬇ 下载 JSON',
    'graph.close': '✕',
    'graph.empty': '（项目没有图谱）',
    'graph.error': '加载图谱失败：{message}',

    'gallery.title': '挑一个模板',
    'gallery.close': '✕',

    'modal.new.title': '新建项目',
    'modal.new.name_label': '名称',
    'modal.new.name_placeholder': '例如：nexu-io 发布预告',
    'modal.new.intent_label': '意图（可选）',
    'modal.new.intent_placeholder': '一句话说说这个视频在讲什么',
    'modal.new.cancel': '取消',
    'modal.new.create': '创建',
    'modal.new.name_required': '名称不能空',
    'modal.new.created': '已创建 "{name}"',
    'modal.new.failed': '创建项目失败',

    'language.label': '语言',

    'settings.title': '设置',
    'settings.tab.agent': 'Agent',
    'settings.tab.audio': '音频 (Edge-TTS)',
    'settings.tab.language': '界面语言',
    'settings.tab.about': '关于',

    'settings.audio.title': '音频 · Edge-TTS & 音乐',
    'settings.audio.subtitle': '用于配音 (Edge-TTS / 9router) 与配乐生成的服务端口。',
    'settings.audio.loading': '检查中…',
    'settings.audio.api_key': 'API Key（可选 / 9router）',
    'settings.audio.api_key_placeholder': '若 9router 开启了鉴权请输入 key',
    'settings.audio.region': 'TTS 服务端口',
    'settings.audio.region_intl': '🌐 本地 9router · http://192.168.68.18:20128/v1',
    'settings.audio.region_cn': '🌐 Localhost · http://127.0.0.1:20128/v1',
    'settings.audio.base_url': 'Base URL',
    'settings.audio.save': '保存',
    'settings.audio.clear': '清除',
    'settings.audio.configured': '✓ 已配置 · {key} · 来自{source}',
    'settings.audio.not_configured': '当前使用默认端口: http://192.168.68.18:20128/v1',
    'settings.audio.source_config': '设置',
    'settings.audio.source_env': '环境变量',
    'settings.audio.saving': '保存中…',
    'settings.audio.saved': '✓ 已保存',
    'settings.audio.save_failed': '保存失败：{message}',
    'settings.audio.need_key': '请先填写有效配置。',
    'settings.audio.hint': 'Edge-TTS 默认通过 9router 生成自然的高质量多语言语音。',

    'settings.agent.title': 'Agent',
    'settings.agent.subtitle': '选一个运行时把你的对话翻成 HTML。',
    'settings.agent.mode.local': '本机 CLI',
    'settings.agent.mode.byok': 'BYOK (API)',
    'settings.agent.detected': '已检测到的 agent（{count}）',
    'settings.agent.test': '测试',
    'settings.agent.testing': '测试中…',
    'settings.agent.test_ok': '通过 · {ms}ms · {bytes}B',
    'settings.agent.test_fail': '失败：{message}',
    'settings.agent.empty_reply': '失败：agent 返回为空',
    'settings.agent.use': '使用',
    'settings.agent.in_use': '当前',
    'settings.agent.unavailable': '未安装',
    'agent.sign_in': '登录',
    'agent.signing_in': '登录中…',
    'agent.signed_in': '✓ 已登录',
    'agent.sign_in_failed': '登录失败',
    'agent.recommended': '推荐 · 一次登录，多种模型',
    'settings.agent.byok.intro': '直连 Anthropic / OpenRouter / 9router API。从环境变量读：',
    'settings.agent.byok.env_key': 'ANTHROPIC_API_KEY 或 ANTHROPIC_AUTH_TOKEN',
    'settings.agent.byok.env_base': 'ANTHROPIC_BASE_URL（默认 http://127.0.0.1:20128/v1）',
    'settings.agent.rescan': '↻ 重新扫描',
    'settings.agent.rescanned': '已重新扫描',

    'settings.language.title': '界面语言',
    'settings.language.subtitle': 'Studio 界面语言，切换立即生效。',
    'settings.language.vi': 'Tiếng Việt',
    'settings.language.en': 'English',
    'settings.language.zh': '中文',
    'settings.language.vi_sub': 'VI',
    'settings.language.en_sub': 'EN',
    'settings.language.zh_sub': 'ZH-CN',

    'settings.about.title': '关于',
    'settings.about.subtitle': 'html-video — 开源的 HTML→视频 meta-layer，为 coding agent 设计。',
    'settings.about.version': '版本',
    'settings.about.repo': '代码仓库',
    'settings.about.discord': 'Discord',
    'settings.about.license': '许可',
    'settings.about.related': '相关项目',

    'toolbar.settings': '设置',

    'tpl_preview.cancel': '取消',
    'tpl_preview.use': '使用此模板',
    'tpl_preview.replace_confirm': '把当前模板替换为 "{name}"？现有预览不会被覆盖，下一轮 chat 时 agent 会按新模板重写。',
    'tpl_preview.applied': '已切换模板：{name}',
    'tpl_preview.fps_dur': '{fps}fps · {duration}秒 · {aspect}',
    'tpl_preview.source_skill': '改编自',
    'tpl_preview.source_origin': '设计渊源',
    'tpl_preview.source_license': '许可证',
  },
};

const STORAGE_KEY = 'hv.studio.locale';
let _locale = resolveInitialLocale();

function resolveInitialLocale() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && AVAILABLE_LOCALES.includes(stored)) return stored;
  } catch {
    /* localStorage unavailable */
  }
  return DEFAULT_LOCALE;
}

export function getLocale() {
  return _locale;
}

export function setLocale(loc) {
  if (!AVAILABLE_LOCALES.includes(loc)) return;
  _locale = loc;
  try { localStorage.setItem(STORAGE_KEY, loc); } catch {}
  // Notify listeners (the studio app re-renders).
  document.dispatchEvent(new CustomEvent('hv-locale-change', { detail: { locale: loc } }));
}

/**
 * Apply i18n to static DOM elements. Markers:
 *   data-i18n="key"          → textContent
 *   data-i18n-attr="placeholder:key,title:key2"  → set those attrs
 *   data-i18n-html="key"     → innerHTML (caution: only for trusted keys)
 *
 * Call once after DOMContentLoaded and also on every locale change.
 */
export function applyDomI18n(root) {
  const r = root || document;
  r.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  r.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  r.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const pairs = (el.dataset.i18nAttr || '').split(',').map((s) => s.trim()).filter(Boolean);
    for (const pair of pairs) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
  });
}

document.addEventListener('hv-locale-change', () => applyDomI18n());
document.addEventListener('DOMContentLoaded', () => applyDomI18n());

/**
 * Translate a key. `params` is a plain object whose keys substitute
 * `{key}` placeholders in the resolved string.
 */
export function t(key, params) {
  const dict = DICT[_locale] ?? DICT[DEFAULT_LOCALE];
  let s = dict[key];
  if (s === undefined) {
    // Fall back to Vietnamese, then English, then to the key itself.
    s = DICT[DEFAULT_LOCALE]?.[key] ?? DICT['en']?.[key] ?? key;
  }
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      s = s.replaceAll(`{${k}}`, String(v));
    }
  }
  return s;
}
