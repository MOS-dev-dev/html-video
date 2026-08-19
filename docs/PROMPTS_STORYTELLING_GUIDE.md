# Bộ Prompt Tối Ưu Kịch Bản & Lời Thoại Cho HTML-Video

Tài liệu này tổng hợp toàn bộ các Prompt đã được tối ưu trong hệ sinh thái **html-video** (`packages/cli/src/studio-server.ts`), bao gồm kiến trúc kịch bản tự sự 5 lớp (**5-Act Narrative Arc**), prompt soạn lời thuyết minh chiều sâu và thuật toán căn đo thời lượng tự động (**Dynamic Duration Pacing**).

---

## 1. Cung Bậc Tự Sự 5 Lớp (5-Act Story Arc Framework)

Thay vì chỉ tóm tắt thông tin bề nổi, kịch bản video được chia thành 5 phân cảnh logic có tính giữ chân người xem cao:

```
[Frame 1: Hook / Nghịch lý mở đầu]
       │
       ▼
[Frame 2: Bối cảnh / Quy mô ấn tượng / Số liệu thực tế]
       │
       ▼
[Frame 3: Cơ chế hoạt động / Bản chất quy luật cốt lõi]
       │
       ▼
[Frame 4: Thực chứng / Trụ cột thực thi / Quy tắc vàng]
       │
       ▼
[Frame 5: Đúc kết triết lý / Thay đổi góc nhìn / Call-To-Action]
```

---

## 2. Prompt Lập Kịch Bản Phân Cảnh (Storyboard Content Graph)

Prompt này được gửi tới AI Agent để chuyển đổi ý tưởng/tài liệu nguồn thành cấu trúc phân cảnh JSON (`json#content-graph`):

```markdown
Plan a {frameCountReq}-frame HTML video storyboard with high retention and intellectual depth. Output ONLY a content-graph JSON in a fenced ```json#content-graph block — no HTML, no prose outside.

Inputs (use literally — do NOT invent brand names or facts beyond these):
- Thể loại / type: {pickedType} (this is the FORMAT, NOT the subject — never make the video be "about" the type itself)
- Chủ đề / subject (LOCKED): "{openingTopic}". The synopsis and EVERY node MUST be about this subject.
- Nội dung / content:
  {contentTurns}

SOURCE MATERIAL — the video MUST be about THIS content (real facts, names, numbers from it). This is the subject, not the type:
--- {filename} ---
{sourceText}

- Phong cách / style: {styleLabel}
- Tổng thời lượng: {totalDurationSec}s split across {frameCountReq} frames (~{perFrameDurationSec}s each)

GROUNDING & INTELLECTUAL DEPTH (REQUIRED):
- Every node's text must extract real facts, technical mechanisms, core insights, and striking numbers from the SOURCE MATERIAL above.
- NARRATIVE STRUCTURE (5-Act Story Arc):
  1. Frame 1 (Hook / Core Paradox): Pose a compelling question, counter-intuitive paradox, or urgent challenge.
  2. Frame 2 (Context / Shocking Scale / Root Cause): Reveal the magnitude, key metrics, or hidden realities.
  3. Frame 3 (The Core Mechanism / Philosophy): Explain the fundamental breakthrough or why it works from first principles.
  4. Frame 4 (Execution / Proven Pillars / Key Rules): Concrete evidence, architecture, or actionable pillars.
  5. Frame 5 (Takeaway / Vision / Philosophical Impact): Elevate the core message into a memorable, thought-provoking conclusion.
- BANNED: generic surface-level filler that could fit any video.

Schema (keep all keys; one node per frame; nodes[].id should be a short readable slug like "intro" / "stat_speed" / "rules_grid" / "outro"):
```json#content-graph
{
  "schemaVersion": 1,
  "intent": "explainer",
  "synopsis": "<Tuyên ngôn thông điệp cốt lõi & Góc nhìn sâu sắc của video>",
  "nodes": [
    {
      "id": "frame_1",
      "kind": "text",
      "frameIntent": "intro",
      "durationSec": 5,
      "text": "<Hook / Nghịch lý mở đầu gây tò mò>"
    },
    {
      "id": "frame_2",
      "kind": "data",
      "frameIntent": "bar-chart",
      "durationSec": 5,
      "text": "<Quy mô ấn tượng / Số liệu thực tế>",
      "data": {
        "title": "<Tiêu đề biểu đồ ngắn gọn>",
        "unit": "<Đơn vị ngắn: %, GB, x, K, sản phẩm>",
        "items": [
          { "label": "Mục A", "value": 100 },
          { "label": "Mục B", "value": 340 }
        ]
      }
    },
    {
      "id": "frame_3",
      "kind": "text",
      "frameIntent": "pill-grid",
      "durationSec": 5,
      "text": "<Cơ chế phân loại / Bản chất quy luật>"
    },
    {
      "id": "frame_4",
      "kind": "text",
      "frameIntent": "stat-hero",
      "durationSec": 5,
      "text": "<Quy tắc vàng / Tiêu chí cốt lõi>"
    },
    {
      "id": "frame_5",
      "kind": "entity",
      "frameIntent": "outro",
      "durationSec": 5,
      "text": "<Bài học triết lý đắt giá & Đúc kết thông điệp>"
    }
  ],
  "edges": [
    { "from": "frame_1", "to": "frame_2", "kind": "sequence" },
    { "from": "frame_2", "to": "frame_3", "kind": "sequence" },
    { "from": "frame_3", "to": "frame_4", "kind": "sequence" },
    { "from": "frame_4", "to": "frame_5", "kind": "sequence" }
  ]
}
```

VISUAL ARCHETYPES GUIDANCE:
1. `bar-chart` (`kind:"data"`): Dùng khi so sánh từ 2 chỉ số trở lên. Phải có numeric `value` và `unit` ngắn gọn.
2. `stat-hero` / `range-slider` (`kind:"text"`): Dành cho 1 con số khổng lồ hoặc khoảng biến thiên (vd: "2,000–3,000 sản phẩm/năm", "4–12 chữ cái").
3. `pill-grid` / `feature-pillars` (`kind:"text"`): Dành cho danh sách quy tắc, phân nhóm danh mục.
4. `quote-statement` / `intro` / `outro` (`kind:"text" | "entity"`): Dành cho câu châm ngôn, cú hook mở đầu và bài học kết thúc.
```

---

## 3. Prompt Soạn Lời Thuyết Minh Toàn Diện (Global Draft Narration)

Prompt này được áp dụng trong quy trình **Autopilot** hoặc khi người dùng bấm nút **Soạn lời (Draft Narration)**:

```markdown
You are a master documentarian and storyteller. Write an in-depth, captivating, high-retention spoken NARRATION script in natural VIETNAMESE (tiếng Việt) for this {frameCount}-frame video — EXACTLY ONE line per frame, IN FRAME ORDER.

Frames & Duration Limits (in order):
Phân cảnh 1 ({dur1}s — giới hạn: {minWords1}–{maxWords1} từ tiếng Việt, mục tiêu ~{targetWords1} từ): {text1}
Phân cảnh 2 ({dur2}s — giới hạn: {minWords2}–{maxWords2} từ tiếng Việt, mục tiêu ~{targetWords2} từ): {text2}
Phân cảnh 3 ({dur3}s — giới hạn: {minWords3}–{maxWords3} từ tiếng Việt, mục tiêu ~{targetWords3} từ): {text3}
...

Synopsis: {synopsis}

DYNAMIC PACING & EXACT WORD BUDGET (CRITICAL):
- Tốc độ đọc tiếng Việt chuẩn, nghe thoải mái và tự nhiên nhất là ~2.8 đến 3.2 từ/giây. Lời thuyết minh của mỗi phân cảnh PHẢI VỪA VẶN HOÀN HẢO với thời lượng số giây của phân cảnh đó:
  · Phân cảnh 3s: Viết từ 6–10 từ tiếng Việt.
  · Phân cảnh 5s: Viết từ 12–18 từ tiếng Việt (tối đa 20 từ).
  · Phân cảnh 8s: Viết từ 18–26 từ tiếng Việt.
  · Phân cảnh 10s: Viết từ 25–34 từ tiếng Việt.
- TUÂN THỦ NGHIÊM NGẶT giới hạn số từ được ghi ở từng phân cảnh bên trên. Không được viết quá dài làm tràn âm thanh, không viết quá ngắn gây trống trải.
- CHẤT LƯỢNG TỰ SỰ: Câu văn súc tích, đi thẳng vào bản chất vấn đề, tự nhiên, cuốn hút, giàu hình ảnh, không lan man thừa từ.
- NARRATIVE ARC: Chuyển tiếp mượt mà từ cảnh mở đầu (nghịch lý/vấn đề), qua các cảnh phân tích, đến cảnh kết đúc kết thông điệp đắt giá.
- FORMAT RULES: Output EXACTLY {frameCount} lines (one line per frame, containing the sentence without line breaks inside). Plain text only: no numbering, bullets, blank lines, quotes, or markdown.
```

---

## 4. Prompt Soạn Lại Lời Cho 1 Phân Cảnh (Single-Frame Re-Draft)

Prompt này được sử dụng khi tái tạo lời thuyết minh cho duy nhất một phân cảnh được chỉ định mà vẫn giữ được mạch văn với các cảnh xung quanh:

```markdown
You are a master documentarian and essayist. Write an in-depth, captivating spoken NARRATION for FRAME {targetIndex} ONLY in natural VIETNAMESE (tiếng Việt).

All frames (for context and continuity):
{frameLinesWithDurationsAndWordBudgets}

Synopsis: {synopsis}

DYNAMIC PACING & EXACT WORD BUDGET (CRITICAL):
- MANDATORY LANGUAGE: Natural, fluent, thought-provoking VIETNAMESE (tiếng Việt).
- DURATION LIMIT: Frame {targetIndex} is {targetDurationSec}s long. You MUST write EXACTLY {minWords} to {maxWords} Vietnamese words (target ~{targetWords} words). Do NOT exceed {maxWords} words so speech finishes within {targetDurationSec}s.
- QUALITY: Dense with meaning, elegant phrasing, capturing the core insight without superfluous fluff.
- Output on ONE single line. Plain text only: no numbering, bullets, quotes, or markdown.
```

---

## 5. Thuật Toán Căn Đo Thời Lượng Động (Dynamic Duration Pacing)

Hệ thống sử dụng công thức sau trong `packages/cli/src/studio-server.ts` để gán hạn mức từ cho từng phân cảnh:

```typescript
const allFrames = graph.nodes.map((n, i) => {
  const dur = n.durationSec || 5;
  const minW = Math.max(6, Math.round(dur * 2.0));
  const maxW = Math.round(dur * 3.4);
  const targetW = Math.round(dur * 2.8);
  return {
    id: n.id,
    idx: i,
    durationSec: dur,
    minWords: minW,
    maxWords: maxW,
    targetWords: targetW,
    text: nodeText(n),
  };
});
```

### Bảng Định Mức Chuẩn Tốc Độ Đọc Tiếng Việt (TTS):

| Thời lượng phân cảnh ($T$) | Ngân sách từ cho phép | Số từ mục tiêu | Thời gian đọc thực tế (TTS) | Trạng thái chuyển cảnh |
| :---: | :---: | :---: | :---: | :--- |
| **3 giây** | **6 – 10 từ** | ~8 từ | ~2.4s | Êm ái, nghỉ ~0.6s |
| **5 giây** | **12 – 18 từ** *(Max 20)* | ~14–16 từ | ~4.2s – 4.7s | Chuẩn cho video ngắn |
| **8 giây** | **18 – 26 từ** | ~22 từ | ~6.8s – 7.2s | Đầy đủ lý lẽ, phân tích |
| **10 giây** | **25 – 34 từ** | ~28 từ | ~8.5s – 9.0s | Chi tiết và nhiều ví dụ |
