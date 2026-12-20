import type { MultipleChoiceQuestion } from "@/features/exercises";
import type { Template } from "../../types";

interface QuestionSpec {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
}

function makeQuestions(specs: QuestionSpec[]): MultipleChoiceQuestion[] {
    return specs.map((spec, index) => {
        const number = String(index + 1).padStart(2, "0");

        return {
            id: `prepositions-of-time-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `prepositions-of-time-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định loại mốc thời gian (giờ, ngày, tháng, mùa, năm hay khoảng thời gian) và ý nghĩa của hành động (kéo dài, hạn chót, xuyên suốt) để chọn giới từ.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `prepositions-of-time-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "My birthday is ___ October 15th.",
        options: ["in", "at", "on", "by"],
        correct: 2,
        explanation: "Dùng on cho ngày tháng cụ thể: on October 15th.",
    },
    {
        prompt: "We usually have a big family dinner ___ Christmas Eve.",
        options: ["on", "in", "at", "during"],
        correct: 0,
        explanation: "Dùng on cho ngày lễ cụ thể có Eve hoặc Day: on Christmas Eve.",
    },
    {
        prompt: "The movie starts ___ 7:30 PM, so let's meet outside the cinema at 7:15.",
        options: ["in", "on", "from", "at"],
        correct: 3,
        explanation: "Dùng at cho giờ giấc cụ thể: at 7:30 PM.",
    },
    {
        prompt: "I always drink a cup of warm water ___ the morning before breakfast.",
        options: ["on", "in", "at", "since"],
        correct: 1,
        explanation: "Dùng in cho buổi trong ngày: in the morning.",
    },
    {
        prompt: "Please finish and submit this assignment ___ next Monday at the latest.",
        options: ["until", "for", "by", "during"],
        correct: 2,
        explanation: "Cụm at the latest (muộn nhất là) chỉ hạn chót nên dùng by.",
    },
    {
        prompt: "The museum stays open ___ 6 PM every weekday.",
        options: ["until", "by", "since", "within"],
        correct: 0,
        explanation:
            "Việc mở cửa kéo dài liên tục cho đến 6 giờ tối rồi dừng nên dùng until.",
    },
    {
        prompt: "They have been living in Hanoi ___ more than ten years.",
        options: ["since", "during", "in", "for"],
        correct: 3,
        explanation:
            "More than ten years là độ dài của một khoảng thời gian nên dùng for.",
    },
    {
        prompt: "Sarah hasn't visited her hometown ___ 2022.",
        options: ["for", "since", "during", "from"],
        correct: 1,
        explanation: "2022 là mốc bắt đầu trong thì hiện tại hoàn thành nên dùng since.",
    },
    {
        prompt: "My phone accidentally rang ___ the final exam, which was so embarrassing!",
        options: ["for", "while", "during", "since"],
        correct: 2,
        explanation:
            "The final exam là danh từ chỉ sự kiện nên dùng during (while phải đi với mệnh đề).",
    },
    {
        prompt: "The coffee shop is open ___ 7 AM ___ 10 PM daily.",
        options: ["from / to", "since / until", "between / to", "for / until"],
        correct: 0,
        explanation:
            "Cặp giới từ cố định chỉ điểm bắt đầu và kết thúc: from 7 AM to 10 PM.",
    },
    {
        prompt: "You should brush your teeth ___ going to bed every night.",
        options: ["after", "during", "throughout", "before"],
        correct: 3,
        explanation: "Nghĩa phù hợp: đánh răng trước khi đi ngủ (before going to bed).",
    },
    {
        prompt: "All orders will be delivered ___ three business days.",
        options: ["until", "within", "since", "at"],
        correct: 1,
        explanation: "Within nghĩa là trong vòng, không vượt quá ba ngày làm việc.",
    },
    {
        prompt: "The crowd cheered loudly ___ the entire football match.",
        options: ["at", "since", "throughout", "by"],
        correct: 2,
        explanation:
            "Throughout nhấn mạnh việc diễn ra liên tục xuyên suốt cả trận đấu (the entire football match).",
    },
    {
        prompt: "Owls usually hunt for food ___ night.",
        options: ["at", "in", "on", "for"],
        correct: 0,
        explanation: "Cụm thời điểm cố định: at night (vào ban đêm).",
    },
    {
        prompt: "In Vietnam, the weather is usually hot and humid ___ summer.",
        options: ["on", "at", "by", "in"],
        correct: 3,
        explanation: "Dùng in cho mùa trong năm: in summer.",
    },
    {
        prompt: "The new shopping mall will officially open ___ two weeks.",
        options: ["on", "in", "at", "since"],
        correct: 1,
        explanation:
            "In + khoảng thời gian ở tương lai nghĩa là sau khoảng đó: in two weeks (hai tuần nữa).",
    },
    {
        prompt: "I am going to visit my grandparents ___ Sunday afternoon.",
        options: ["in", "at", "on", "by"],
        correct: 2,
        explanation: "Buổi của một thứ cụ thể dùng on: on Sunday afternoon.",
    },
    {
        prompt: "Don't leave the house ___ I come back with the keys.",
        options: ["until", "by", "during", "for"],
        correct: 0,
        explanation: "Đừng rời nhà liên tục cho đến khi tôi quay lại: dùng until.",
    },
    {
        prompt: "We waited at the bus stop ___ forty-five minutes in the pouring rain.",
        options: ["during", "since", "by", "for"],
        correct: 3,
        explanation:
            "Forty-five minutes là độ dài khoảng thời gian (trả lời How long?) nên dùng for.",
    },
    {
        prompt: "The astronauts landed on the moon ___ the 20th century.",
        options: ["on", "in", "at", "for"],
        correct: 1,
        explanation: "Dùng in cho thế kỷ: in the 20th century.",
    },
    {
        prompt: "We will have a short break ___ the meeting so everyone can grab some coffee.",
        options: ["for", "since", "during", "until"],
        correct: 2,
        explanation: "Trong lúc cuộc họp (the meeting) đang diễn ra nên dùng during.",
    },
    {
        prompt: "He promised to pay me back ___ the end of this month.",
        options: ["until", "for", "during", "by"],
        correct: 3,
        explanation: "Hạn chót trả tiền là không muộn hơn cuối tháng này nên dùng by.",
    },
    {
        prompt: "___ dinner, we sat in the living room and played board games together.",
        options: ["After", "Until", "Since", "By"],
        correct: 0,
        explanation: "Nghĩa phù hợp: sau bữa tối chúng tôi chơi board game (After).",
    },
    {
        prompt: "Let's meet at the café ___ noon to have lunch.",
        options: ["in", "on", "at", "for"],
        correct: 2,
        explanation: "Cụm thời điểm cố định: at noon (vào buổi trưa).",
    },
    {
        prompt: "Are you going to stay in Da Nang ___ the whole week?",
        options: ["at", "throughout", "on", "by"],
        correct: 1,
        explanation:
            "Throughout nhấn mạnh việc ở lại xuyên suốt cả tuần (the whole week).",
    },

    // Dạng 2: Điền giới từ thích hợp
    {
        prompt: "We always travel to the beach ___ July every year.",
        options: ["on", "in", "at", "by"],
        correct: 1,
        explanation: "Dùng in cho tháng: in July.",
    },
    {
        prompt: "The concert ended ___ midnight, so we took a taxi home.",
        options: ["in", "on", "for", "at"],
        correct: 3,
        explanation: "Dùng at cho thời điểm trong ngày: at midnight.",
    },
    {
        prompt: "I have known my best friend ___ we were in primary school.",
        options: ["since", "for", "during", "until"],
        correct: 0,
        explanation:
            "Since chỉ mốc bắt đầu của hành động kéo dài đến hiện tại, ở đây là mốc mệnh đề quá khứ.",
    },
    {
        prompt: "Please reply to this email ___ 48 hours to confirm your booking.",
        options: ["during", "for", "within", "at"],
        correct: 2,
        explanation: "Within nghĩa là trong vòng 48 giờ, không quá 48 giờ.",
    },
    {
        prompt: "She studied continuously ___ 8 PM until she felt too sleepy to continue.",
        options: ["at", "from", "since", "by"],
        correct: 1,
        explanation:
            "Cặp from... until chỉ điểm bắt đầu và điểm kết thúc của khoảng thời gian.",
    },
    {
        prompt: "Most people feel tired ___ Monday mornings after the weekend.",
        options: ["in", "at", "by", "on"],
        correct: 3,
        explanation: "Buổi của một thứ cụ thể dùng on: on Monday mornings.",
    },
    {
        prompt: "I fell asleep ___ the boring presentation at the conference.",
        options: ["for", "since", "during", "within"],
        correct: 2,
        explanation: "The boring presentation là danh từ chỉ sự kiện nên dùng during.",
    },
    {
        prompt: "By law, you must return the library books ___ the due date to avoid a fine.",
        options: ["by", "until", "since", "for"],
        correct: 0,
        explanation:
            "Hạn chót (deadline) phải hoàn tất không muộn hơn ngày đến hạn nên dùng by.",
    },
    {
        prompt: "My parents have been married ___ twenty-five wonderful years.",
        options: ["since", "for", "during", "within"],
        correct: 1,
        explanation:
            "Twenty-five wonderful years là độ dài của khoảng thời gian nên dùng for.",
    },

    // Dạng 3: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "I will meet you on Friday morning to discuss our new project.",
            "I will meet you at Friday morning to discuss our new project.",
            "I will meet you in Friday morning to discuss our new project.",
            "I will meet you since Friday morning to discuss our new project.",
        ],
        correct: 0,
        explanation: "Buổi của một thứ cụ thể dùng on: on Friday morning.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She had lived in London during five years before moving back to Vietnam.",
            "She had lived in London since five years before moving back to Vietnam.",
            "She had lived in London within five years before moving back to Vietnam.",
            "She had lived in London for five years before moving back to Vietnam.",
        ],
        correct: 3,
        explanation:
            "Khoảng thời gian có số đếm (five years) phải dùng for, không dùng during.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "We went camping in last summer, and it was unforgettable.",
            "We went camping on last summer, and it was unforgettable.",
            "We went camping last summer, and it was unforgettable.",
            "We went camping at last summer, and it was unforgettable.",
        ],
        correct: 2,
        explanation:
            "Không dùng in/on/at trước last, next, this, that, every, yesterday, today, tomorrow.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Please finish writing the essay until 5 PM today because the portal closes then.",
            "Please finish writing the essay by 5 PM today because the portal closes then.",
            "Please finish writing the essay during 5 PM today because the portal closes then.",
            "Please finish writing the essay for 5 PM today because the portal closes then.",
        ],
        correct: 1,
        explanation:
            "Hành động phải hoàn tất trước giờ cổng đóng (deadline) nên dùng by thay vì until.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "It rained non-stop during the winter holiday, so we stayed indoors.",
            "It rained non-stop for the winter holiday, so we stayed indoors.",
            "It rained non-stop since the winter holiday, so we stayed indoors.",
            "It rained non-stop by the winter holiday, so we stayed indoors.",
        ],
        correct: 0,
        explanation:
            "Trước danh từ chỉ sự kiện, kỳ nghỉ (the winter holiday) dùng during hoặc throughout, không dùng for.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The festival takes place every year on April.",
            "The festival takes place every year at April.",
            "The festival takes place every year by April.",
            "The festival takes place every year in April.",
        ],
        correct: 3,
        explanation: "Dùng in trước tháng: in April.",
    },
];

export const prepositionsOfTimeTemplate: Template = {
    id: "default-prepositions-of-time",
    title: "Giới từ chỉ thời gian (Prepositions of Time)",
    description:
        "12 giới từ chỉ thời gian trọng tâm: in/on/at, by/until, for/since/during, from...to, before/after, within và throughout.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Giới từ chỉ thời gian (Prepositions of Time)</h1>
<h2>Phần 1: Ba giới từ cơ bản IN, ON, AT</h2>
<h3>1. Giới từ IN</h3>
<p>Dùng cho các khoảng thời gian <strong>dài, rộng và không quá cụ thể</strong>:</p>
<ul><li><strong>Buổi trong ngày:</strong> <em>in the morning, in the afternoon, in the evening</em>.</li><li><strong>Tháng:</strong> <em>in January, in May, in December</em>.</li><li><strong>Mùa:</strong> <em>in spring, in summer, in autumn (fall), in winter</em>.</li><li><strong>Năm:</strong> <em>in 1998, in 2026</em>.</li><li><strong>Thập kỷ / Thế kỷ:</strong> <em>in the 1990s, in the 21st century</em>.</li><li><strong>Khoảng thời gian trong tương lai</strong> (mang nghĩa trong vòng / sau khoảng thời gian đó): <em>in ten minutes, in two weeks, in a few days</em>. Ví dụ: <em>The train will leave in 15 minutes.</em></li></ul>
<h3>2. Giới từ ON</h3>
<p>Dùng cho các đơn vị thời gian <strong>cụ thể hơn (ngày, thứ)</strong>:</p>
<ul><li><strong>Thứ trong tuần:</strong> <em>on Monday, on Fridays, on Sunday morning</em>.</li><li><strong>Ngày tháng cụ thể:</strong> <em>on May 1st, on July 4th, 2026, on 20th November</em>.</li><li><strong>Các dịp đặc biệt có chữ Day hoặc ngày lễ cụ thể:</strong> <em>on Christmas Day, on New Year's Eve, on my birthday, on Independence Day</em>.</li><li><strong>Buổi cụ thể của một ngày/thứ:</strong> <em>on Monday morning, on a cold winter evening, on the morning of June 5th</em>.</li></ul>
<h3>3. Giới từ AT</h3>
<p>Dùng cho các <strong>mốc thời gian chính xác, ngắn hoặc các thời điểm cố định</strong>:</p>
<ul><li><strong>Giờ giấc cụ thể:</strong> <em>at 7:00 AM, at 8:30, at half past six</em>.</li><li><strong>Các thời điểm trong ngày:</strong> <em>at noon, at midday, at midnight, at night, at dawn, at sunrise, at sunset, at dusk</em>.</li><li><strong>Các dịp lễ không có chữ Day:</strong> <em>at Christmas, at Easter, at Tet, at the weekend</em> (Anh-Anh).</li><li><strong>Các cụm từ cố định:</strong> <em>at the moment, at present, at the same time, at dinner time, at the age of...</em></li></ul>
<table><thead><tr><th>Giới từ</th><th>Dùng với</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>in</strong></td><td>buổi trong ngày, tháng, mùa, năm, thập kỷ, thế kỷ, khoảng thời gian tương lai</td><td><em>in the morning, in July, in winter, in 2026, in two weeks</em></td></tr><tr><td><strong>on</strong></td><td>thứ, ngày tháng, ngày lễ có Day/Eve, buổi của một ngày cụ thể</td><td><em>on Monday, on May 1st, on Christmas Day, on Friday evening</em></td></tr><tr><td><strong>at</strong></td><td>giờ giấc, thời điểm cố định, dịp lễ không có Day</td><td><em>at 7:30, at noon, at night, at Christmas</em></td></tr></tbody></table>
<p><strong>Lưu ý:</strong> <strong>không dùng in/on/at</strong> trước các từ <code>this, that, next, last, every, yesterday, today, tomorrow</code>. Đúng: <em>I will see you next Monday.</em> Sai: <em>on next Monday</em>.</p>
<h2>Phần 2: Hạn chót, thời lượng và sự kiện</h2>
<h3>4. Giới từ BY (trước hoặc không muộn hơn một thời điểm)</h3>
<ul><li><strong>Nghĩa:</strong> chậm nhất là vào lúc, trước khi đến một mốc thời gian (chỉ hạn chót, deadline).</li><li><strong>Cách dùng:</strong> thường dùng với thì tương lai hoàn thành, quá khứ hoàn thành hoặc các động từ khuyết thiếu (<em>must, should, have to</em>).</li><li><strong>Ví dụ:</strong> <em>You must submit your report by 5 PM Friday.</em> (Bạn phải nộp báo cáo không muộn hơn 5 giờ chiều thứ Sáu.)</li></ul>
<h3>5. Giới từ UNTIL / TILL (cho đến khi)</h3>
<ul><li><strong>Nghĩa:</strong> diễn tả một hành động hoặc trạng thái <strong>kéo dài liên tục và dừng lại</strong> tại một mốc thời gian cụ thể. <em>Till</em> mang nghĩa giống hệt <em>until</em> nhưng dùng nhiều trong văn nói thân mật hơn.</li><li><strong>Ví dụ:</strong> <em>The library is open until 9 PM.</em> (Thư viện mở liên tục cho đến 9 giờ tối mới đóng.)</li></ul>
<table><thead><tr><th>Phân biệt</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>BY</strong></td><td>Hành động <strong>hoàn tất trước</strong> mốc thời gian.</td><td><em>Finish it by Monday.</em> (Phải làm xong trước hoặc vào thứ Hai.)</td></tr><tr><td><strong>UNTIL</strong></td><td>Hành động <strong>kéo dài liên tục cho tới</strong> mốc thời gian.</td><td><em>Wait here until Monday.</em> (Đợi liên tục ở đây cho tới thứ Hai.)</td></tr></tbody></table>
<h3>6. Giới từ FOR (trong khoảng thời gian)</h3>
<ul><li><strong>Nghĩa:</strong> chỉ <strong>độ dài của một khoảng thời gian</strong>, trả lời câu hỏi <em>How long?</em></li><li><strong>Đi kèm:</strong> <em>for two hours, for three days, for a week, for six months, for ten years, for a long time, for ages</em>.</li><li><strong>Ví dụ:</strong> <em>I have lived in Ho Chi Minh City for five years.</em></li></ul>
<h3>7. Giới từ SINCE (kể từ một thời điểm)</h3>
<ul><li><strong>Nghĩa:</strong> chỉ <strong>điểm bắt đầu</strong> của một hành động kéo dài đến hiện tại (hoặc đến một mốc trong quá khứ). Thường dùng với các thì hoàn thành (<em>have/has V3/ed, had V3/ed</em>).</li><li><strong>Đi kèm:</strong> <em>since 2019, since Monday, since last month, since 8 AM, since I was a child</em>.</li><li><strong>Ví dụ:</strong> <em>She has worked for this company since 2020.</em></li></ul>
<h3>8. Giới từ DURING (trong suốt một sự kiện hoặc khoảng thời gian)</h3>
<ul><li><strong>Nghĩa:</strong> diễn tả một hành động xảy ra <strong>trong lúc một sự kiện hoặc giai đoạn nào đó đang diễn ra</strong>.</li><li><strong>Cấu trúc:</strong> <code>during + Danh từ / Cụm danh từ</code>. <strong>Không</strong> đi với con số chỉ thời lượng (sai: <em>during two hours</em>) và <strong>không</strong> đi với mệnh đề S + V.</li><li><strong>Ví dụ:</strong> <em>Nobody spoke during the meeting. It rained heavily during the night.</em></li></ul>
<table><thead><tr><th>Phân biệt</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>FOR</strong></td><td>Nhấn mạnh <em>bao lâu</em>.</td><td><em>for two weeks</em></td></tr><tr><td><strong>DURING</strong></td><td>Nhấn mạnh <em>khi nào / trong dịp nào</em>.</td><td><em>during the summer holiday</em></td></tr></tbody></table>
<h2>Phần 3: Điểm bắt đầu, kết thúc và phạm vi thời gian</h2>
<h3>9. Giới từ FROM... TO (từ... đến...)</h3>
<p>Chỉ điểm bắt đầu và điểm kết thúc của một khoảng thời gian. Có thể dùng <em>from... until/till</em> với nghĩa tương đương. Ví dụ: <em>The office is open from 8:00 AM to 5:30 PM.</em></p>
<h3>10. Giới từ BEFORE / AFTER (trước / sau)</h3>
<ul><li><strong>BEFORE (trước khi):</strong> đứng trước danh từ, V-ing, mốc thời gian hoặc mệnh đề. Ví dụ: <em>Please wash your hands before dinner. Before leaving, lock the door.</em></li><li><strong>AFTER (sau khi):</strong> đứng trước danh từ, V-ing, mốc thời gian hoặc mệnh đề. Ví dụ: <em>We will go for a walk after school.</em></li></ul>
<h3>11. Giới từ WITHIN (trong vòng)</h3>
<p>Xảy ra <strong>bên trong giới hạn</strong> của một khoảng thời gian nhất định, không vượt quá khoảng thời gian đó. Ví dụ: <em>You will receive a confirmation email within 24 hours.</em> (Trong vòng 24 giờ, không quá 24 giờ.)</p>
<h3>12. Giới từ THROUGHOUT (xuyên suốt)</h3>
<p>Xảy ra liên tục từ đầu đến cuối <strong>xuyên suốt cả một giai đoạn</strong> (nhấn mạnh hơn <em>during</em>). Ví dụ: <em>It stayed cold throughout the winter. She remained calm throughout the entire interview.</em></p>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
