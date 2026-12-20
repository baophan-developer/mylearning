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
            id: `prepositions-of-cause-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `prepositions-of-cause-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định thành phần đứng sau chỗ trống là danh từ/V-ing hay một mệnh đề (S + V), rồi chọn giới từ hoặc liên từ chỉ nguyên nhân, mục đích phù hợp.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `prepositions-of-cause-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "The outdoor concert was postponed ___ the heavy thunderstorm.",
        options: ["because", "because of", "since", "as"],
        correct: 1,
        explanation:
            "Phía sau là cụm danh từ (the heavy thunderstorm) nên dùng giới từ because of.",
    },
    {
        prompt: "The delay of the train was ___ a signal failure on the main line.",
        options: ["because", "for", "due to", "since"],
        correct: 2,
        explanation:
            "Due to đứng sau động từ to be (was) và trước cụm danh từ (a signal failure).",
    },
    {
        prompt: "I went to the supermarket ___ some fresh vegetables and fruit.",
        options: ["due to", "owing to", "on account of", "for"],
        correct: 3,
        explanation: "For chỉ mục đích đi mua sắm: for some fresh vegetables and fruit.",
    },
    {
        prompt: "She achieved her dream of becoming a doctor ___ sheer perseverance.",
        options: ["through", "because", "since", "for"],
        correct: 0,
        explanation:
            "Through chỉ nguyên nhân thông qua một quá trình hoặc phẩm chất: through sheer perseverance.",
    },
    {
        prompt: "___ his poor health, the elderly professor decided to retire early.",
        options: ["Because", "As", "On account of", "Since"],
        correct: 2,
        explanation:
            "Phía sau là cụm danh từ (his poor health) và câu mang sắc thái trang trọng nên dùng On account of.",
    },
    {
        prompt: "Thank you very much ___ helping me move into my new apartment!",
        options: ["due to", "for", "because of", "through"],
        correct: 1,
        explanation: "Cấu trúc cố định: Thank you for + N / V-ing.",
    },
    {
        prompt: "The school was closed for two days ___ the severe snowstorm.",
        options: ["because", "since", "as", "owing to"],
        correct: 3,
        explanation:
            "Phía sau là cụm danh từ (the severe snowstorm) nên dùng giới từ owing to.",
    },
    {
        prompt: "A thermometer is a device used ___ measuring temperature.",
        options: ["for", "because of", "due to", "on account of"],
        correct: 0,
        explanation: "Chỉ công dụng, mục đích của đồ vật: used for + V-ing.",
    },
    {
        prompt: "He made a huge mistake ___ lack of experience.",
        options: ["because", "since", "through", "as"],
        correct: 2,
        explanation:
            "Through chỉ nguyên nhân do thiếu sót, sơ suất: through lack of experience.",
    },
    {
        prompt: "We couldn't hear the speaker clearly ___ the loud traffic noise outside.",
        options: ["because of", "because", "since", "so"],
        correct: 0,
        explanation:
            "Phía sau là cụm danh từ (the loud traffic noise) nên dùng because of.",
    },
    {
        prompt: "The driver was fined heavily ___ parking in a no-parking zone.",
        options: ["due to", "for", "on account of", "through"],
        correct: 1,
        explanation: "Chỉ lý do bị phạt: fined for + V-ing.",
    },
    {
        prompt: "___ the rising cost of raw materials, the company had to increase its prices.",
        options: ["Because", "As", "Since", "Owing to"],
        correct: 3,
        explanation:
            "Đứng đầu câu trước cụm danh từ (the rising cost of raw materials) nên dùng Owing to.",
    },
    {
        prompt: "Many flights were canceled yesterday ___ it was too foggy.",
        options: ["because of", "due to", "because", "owing to"],
        correct: 2,
        explanation:
            "Bẫy: phía sau là một mệnh đề (it was too foggy) nên phải dùng liên từ because.",
    },
    {
        prompt: "They apologized ___ arriving late to the important business meeting.",
        options: ["for", "due to", "through", "on account of"],
        correct: 0,
        explanation: "Cấu trúc cố định: apologize for + V-ing.",
    },
    {
        prompt: "The historic bridge collapsed ___ decades of neglect and heavy flooding.",
        options: ["because", "due to", "since", "as"],
        correct: 1,
        explanation:
            "Phía sau là cụm danh từ (decades of neglect and heavy flooding) nên dùng due to.",
    },
    {
        prompt: "She learned to speak English fluently ___ watching movies and practicing daily.",
        options: ["on account of", "due to", "owing to", "through"],
        correct: 3,
        explanation:
            "Through chỉ cách thức, quá trình dẫn đến kết quả: through watching movies and practicing daily.",
    },
    {
        prompt: "The outdoor picnic was canceled ___ the weather forecast predicted rain.",
        options: ["because", "because of", "due to", "on account of"],
        correct: 0,
        explanation:
            "Bẫy: phía sau là mệnh đề (the weather forecast predicted rain) nên phải dùng liên từ because.",
    },
    {
        prompt: "He was praised by the principal ___ his honesty and bravery.",
        options: ["through", "for", "due to", "owing to"],
        correct: 1,
        explanation: "Khen ngợi vì lý do gì: praised for + N.",
    },
    {
        prompt: "___ a minor injury, the star striker will miss next Sunday's match.",
        options: ["Because", "Since", "On account of", "As"],
        correct: 2,
        explanation:
            "Đứng đầu câu trước cụm danh từ (a minor injury) nên dùng On account of.",
    },
    {
        prompt: "I bought this special brush ___ cleaning the computer keyboard.",
        options: ["on account of", "due to", "owing to", "for"],
        correct: 3,
        explanation: "Chỉ mục đích sử dụng của chiếc bàn chải: for + V-ing.",
    },

    // Dạng 2: Viết lại câu (chuyển từ because sang giới từ)
    {
        prompt: "We couldn't sleep last night because the neighbors were noisy. → We couldn't sleep last night because of ___.",
        options: [
            "the noisy neighbors",
            "the neighbors were noisy",
            "neighbors are noisy",
            "that the neighbors noisy",
        ],
        correct: 0,
        explanation:
            "Sau because of phải là cụm danh từ: the noisy neighbors (hoặc the neighbors' noise).",
    },
    {
        prompt: "The match was delayed because it rained heavily. → The match was delayed due to ___.",
        options: [
            "it rained heavily",
            "the heavy rain",
            "rained heavily",
            "the rain heavy",
        ],
        correct: 1,
        explanation:
            "Sau due to phải là cụm danh từ: the heavy rain, không dùng mệnh đề.",
    },
    {
        prompt: "She lost her job because she was always late. → She lost her job on account of ___.",
        options: [
            "she was always late",
            "always late",
            "always being late",
            "she always being late",
        ],
        correct: 2,
        explanation:
            "Sau on account of dùng danh từ hoặc V-ing: always being late (hoặc her constant lateness).",
    },
    {
        prompt: "He didn't go to school yesterday because he had a fever. → He didn't go to school yesterday owing to ___.",
        options: ["he had a fever", "had a fever", "he having a fever", "having a fever"],
        correct: 3,
        explanation:
            "Sau owing to dùng cụm danh từ hoặc V-ing: a fever (hoặc having a fever).",
    },
    {
        prompt: "They succeeded in the business because they worked very hard. → They succeeded in the business through ___.",
        options: [
            "their hard work",
            "they worked very hard",
            "they work hard",
            "worked very hard",
        ],
        correct: 0,
        explanation:
            "Sau through dùng danh từ hoặc V-ing: their hard work (hoặc working very hard).",
    },
    {
        prompt: "The streets were flooded because the storm was severe. → The streets were flooded because of ___.",
        options: [
            "the storm was severe",
            "the severe storm",
            "severe was the storm",
            "the storm severe",
        ],
        correct: 1,
        explanation: "Sau because of phải là cụm danh từ: the severe storm.",
    },
    {
        prompt: "The plane couldn't take off because the fog was thick. → The plane couldn't take off due to ___.",
        options: ["the fog was thick", "the fog thick", "the thick fog", "fog was thick"],
        correct: 2,
        explanation: "Sau due to phải là cụm danh từ: the thick fog.",
    },
    {
        prompt: "Everyone likes Anna because she is very kind. → Everyone likes Anna because of ___.",
        options: ["she is very kind", "she kind", "is very kind", "her kindness"],
        correct: 3,
        explanation:
            "Sau because of phải là danh từ: her kindness (tính từ kind chuyển thành danh từ kindness).",
    },

    // Dạng 3: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The picnic was canceled because of the bad weather.",
            "The picnic was canceled because the bad weather.",
            "The picnic was canceled because of the weather was bad.",
            "The picnic was canceled because of that the weather was bad.",
        ],
        correct: 0,
        explanation: "Phía sau là cụm danh từ (the bad weather) nên dùng because of.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Her success was due to she worked very hard every day.",
            "Her success was due to her hard work every day.",
            "Her success was due to because she worked very hard every day.",
            "Her success was due to that she worked very hard every day.",
        ],
        correct: 1,
        explanation:
            "Sau due to phải là danh từ hoặc cụm danh từ (her hard work), không dùng mệnh đề.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "I bought a new pair of scissors for cut paper and fabric.",
            "I bought a new pair of scissors for to cut paper and fabric.",
            "I bought a new pair of scissors for cutting paper and fabric.",
            "I bought a new pair of scissors for cuts paper and fabric.",
        ],
        correct: 2,
        explanation: "Sau giới từ for, động từ phải thêm -ing: for cutting.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Owing to he was ill, he could not attend the conference.",
            "Owing to he is ill, he could not attend the conference.",
            "Owing to that he was ill, he could not attend the conference.",
            "Owing to his illness, he could not attend the conference.",
        ],
        correct: 3,
        explanation: "Sau owing to phải là cụm danh từ: his illness.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The accident happened because the driver fell asleep at the wheel.",
            "The accident happened because of the driver fell asleep at the wheel.",
            "The accident happened due to the driver fell asleep at the wheel.",
            "The accident happened on account of the driver fell asleep at the wheel.",
        ],
        correct: 0,
        explanation:
            "Phía sau là mệnh đề (the driver fell asleep) nên phải dùng liên từ because.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "On account of it was raining, we took a taxi home.",
            "On account of the rain, we took a taxi home.",
            "On account of that it was raining, we took a taxi home.",
            "On account of it rained, we took a taxi home.",
        ],
        correct: 1,
        explanation: "Sau on account of phải là danh từ hoặc cụm danh từ: the rain.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Thank you because of inviting me to your birthday party last night.",
            "Thank you due to inviting me to your birthday party last night.",
            "Thank you for inviting me to your birthday party last night.",
            "Thank you through inviting me to your birthday party last night.",
        ],
        correct: 2,
        explanation: "Cấu trúc cố định: Thank you for + V-ing.",
    },
];

export const prepositionsOfCauseTemplate: Template = {
    id: "default-prepositions-of-cause-purpose-reason",
    title: "Giới từ chỉ nguyên nhân, mục đích và lý do (Prepositions of Cause, Purpose & Reason)",
    description:
        "6 giới từ trọng tâm: because of, due to, owing to, for, through, on account of và cách phân biệt với liên từ because, since, as.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Giới từ chỉ nguyên nhân, mục đích và lý do (Prepositions of Cause, Purpose &amp; Reason)</h1>
<h2>Phần 1: Because of, due to, owing to</h2>
<h3>1. BECAUSE OF (bởi vì)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>Because of + Danh từ (N) / Cụm danh từ (NP) / V-ing</code>.</li><li><strong>Đặc điểm:</strong> phổ biến nhất, dùng được trong cả văn nói và văn viết (từ thân mật đến trang trọng).</li><li><strong>Ví dụ:</strong><ul><li><em>The football match was canceled because of the heavy rain.</em> (danh từ)</li><li><em>He got a promotion because of working so hard.</em> (V-ing)</li></ul></li></ul>
<h3>2. DUE TO (do, bởi vì)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>Due to + Danh từ (N) / Cụm danh từ (NP)</code>.</li><li><strong>Đặc điểm:</strong> mang sắc thái <strong>trang trọng</strong> (thường gặp trong thông báo, báo chí, kinh doanh). Theo ngữ pháp truyền thống, <em>due to</em> thường đứng sau động từ <strong>to be</strong> (<em>be due to</em>), nhưng trong tiếng Anh hiện đại có thể đứng đầu câu hoặc sau mệnh đề chính tương tự <em>because of</em>.</li><li><strong>Ví dụ:</strong><ul><li><em>The flight delay was due to bad weather conditions.</em> (sau to be)</li><li><em>Due to technical issues, the website is temporarily unavailable.</em> (đầu câu)</li></ul></li></ul>
<h3>3. OWING TO (do, bởi vì)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>Owing to + Danh từ (N) / Cụm danh từ (NP)</code>.</li><li><strong>Đặc điểm:</strong> mang sắc thái <strong>trang trọng</strong>, có thể thay thế cho <em>because of</em> (nhất là khi bổ nghĩa cho động từ hoặc cả mệnh đề, đứng đầu hoặc cuối câu).</li><li><strong>Ví dụ:</strong> <em>Owing to the lack of funds, the project has been postponed. The concert was called off owing to the singer's sudden illness.</em></li></ul>
<h2>Phần 2: For, through, on account of</h2>
<h3>4. FOR (vì, nhằm mục đích, để)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>For + Danh từ (N) / V-ing</code>.</li><li><strong>Cách dùng chính:</strong><ol><li><strong>Chỉ mục đích / công dụng của sự vật:</strong> <em>This knife is used for cutting vegetables. I went to the store for some milk.</em></li><li><strong>Chỉ lý do</strong> (khen ngợi, trách mắng, trừng phạt, cảm ơn, xin lỗi...): <em>Thank you for your help. He was arrested for speeding. She apologized for being late.</em></li></ol></li></ul>
<h3>5. THROUGH (thông qua, do, bởi)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>Through + Danh từ (N) / V-ing</code>.</li><li><strong>Đặc điểm:</strong> chỉ nguyên nhân xuất phát từ <strong>một quá trình, cách thức hoặc lỗi lầm/sơ suất</strong> nào đó dẫn đến kết quả (cả tích cực lẫn tiêu cực).</li><li><strong>Ví dụ:</strong><ul><li><em>He succeeded through hard work and determination.</em> (nhờ thông qua sự chăm chỉ)</li><li><em>She lost her wallet through carelessness.</em> (do sự bất cẩn)</li></ul></li></ul>
<h3>6. ON ACCOUNT OF (vì, do)</h3>
<ul><li><strong>Cấu trúc:</strong> <code>On account of + Danh từ (N) / Cụm danh từ (NP)</code>.</li><li><strong>Đặc điểm:</strong> rất <strong>trang trọng</strong>, thường dùng trong văn bản hành chính, pháp lý, thư tín công việc.</li><li><strong>Ví dụ:</strong> <em>The outdoor event was moved indoors on account of the storm. He retired early on account of his poor health.</em></li></ul>
<h2>Phần 3: Giới từ và liên từ chỉ nguyên nhân</h2>
<h3>Bảng phân biệt quan trọng</h3>
<table><thead><tr><th>Nhóm</th><th>Từ nối</th><th>Theo sau là gì?</th><th>Ví dụ minh họa</th></tr></thead><tbody><tr><td><strong>Giới từ</strong></td><td><em>because of, due to, owing to, on account of, for, through</em></td><td><strong>Danh từ / Cụm danh từ / V-ing</strong></td><td><em>We stayed home because of the rain.</em></td></tr><tr><td><strong>Liên từ</strong></td><td><em>because, since, as</em></td><td><strong>Mệnh đề (S + V)</strong></td><td><em>We stayed home because it rained.</em></td></tr></tbody></table>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
