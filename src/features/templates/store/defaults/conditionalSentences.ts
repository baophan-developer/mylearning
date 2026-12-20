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
            id: `conditionals-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `conditionals-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định loại câu điều kiện (có thật ở hiện tại/tương lai, không có thật ở hiện tại, không có thật ở quá khứ) rồi chia thì ở mệnh đề If và mệnh đề chính theo công thức.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `conditionals-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chia động từ trong ngoặc
    {
        prompt: "If she ___ hard for the test, she will get a high score.",
        options: ["studied", "studies", "will study", "had studied"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 1 (mệnh đề chính có will get): mệnh đề If chia hiện tại đơn, chủ ngữ she nên là studies.",
    },
    {
        prompt: "If I ___ you, I would apologize to her immediately.",
        options: ["am", "will be", "were", "had been"],
        correct: 2,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có would apologize): động từ to be dùng were cho tất cả các ngôi.",
    },
    {
        prompt: "They ___ the flight yesterday if they had arrived at the airport on time.",
        options: [
            "wouldn't have missed",
            "wouldn't miss",
            "didn't miss",
            "hadn't missed",
        ],
        correct: 0,
        explanation:
            "Câu điều kiện loại 3 (mệnh đề If có had arrived, có dấu hiệu yesterday): would not have + V3/ed.",
    },
    {
        prompt: "What ___ you ___ if you found a wallet full of money on the street?",
        options: ["will / do", "would / have done", "did / do", "would / do"],
        correct: 3,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề If chia quá khứ đơn found): would + V nguyên mẫu.",
    },
    {
        prompt: "If it ___ this afternoon, we will play football in the park.",
        options: ["doesn't rain", "won't rain", "didn't rain", "hadn't rained"],
        correct: 0,
        explanation:
            "Câu điều kiện loại 1 (mệnh đề chính có will play): mệnh đề If chia hiện tại đơn, không dùng will.",
    },
    {
        prompt: "If I had known you were in the hospital, I ___ you.",
        options: ["would visit", "will visit", "would have visited", "visited"],
        correct: 2,
        explanation:
            "Câu điều kiện loại 3 (mệnh đề If có had known): would have + V3/ed.",
    },
    {
        prompt: "My brother would buy a new motorbike if he ___ enough money.",
        options: ["has", "had", "would have", "had had"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có would buy): mệnh đề If chia quá khứ đơn had.",
    },
    {
        prompt: "If you heat water to 100 degrees Celsius, it ___.",
        options: ["would boil", "will have boiled", "boiled", "boils"],
        correct: 3,
        explanation:
            "Diễn tả sự thật hiển nhiên nên cả hai vế chia hiện tại đơn: boils (câu điều kiện loại 0, dạng đặc biệt của loại 1).",
    },
    {
        prompt: "She ___ the driving test last week if she hadn't been so nervous.",
        options: ["would pass", "passed", "would have passed", "will pass"],
        correct: 2,
        explanation:
            "Câu điều kiện loại 3 (mệnh đề If có hadn't been, dấu hiệu last week): would have passed.",
    },
    {
        prompt: "Unless he ___ up, he will be late for the morning meeting.",
        options: ["hurries", "doesn't hurry", "hurried", "will hurry"],
        correct: 0,
        explanation:
            "Câu điều kiện loại 1 với Unless: động từ sau Unless chia khẳng định, chủ ngữ he nên là hurries.",
    },
    {
        prompt: "If we ___ closer to the beach, we would go swimming every weekend.",
        options: ["live", "lived", "had lived", "would live"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có would go): mệnh đề If chia quá khứ đơn lived.",
    },
    {
        prompt: "Had I seen your message earlier, I ___ to you right away.",
        options: ["would reply", "replied", "will reply", "would have replied"],
        correct: 3,
        explanation:
            "Đảo ngữ câu điều kiện loại 3 (Had I seen...): mệnh đề chính dùng would have + V3/ed.",
    },
    {
        prompt: "If the weather is nice tomorrow, we ___ on a picnic by the lake.",
        options: ["went", "would go", "will go", "would have gone"],
        correct: 2,
        explanation:
            "Câu điều kiện loại 1 (mệnh đề If chia hiện tại đơn is): mệnh đề chính dùng will go.",
    },
    {
        prompt: "He wouldn't have lost his job if he ___ with his boss.",
        options: ["didn't argue", "hadn't argued", "wouldn't argue", "doesn't argue"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 3 (mệnh đề chính có wouldn't have lost): mệnh đề If dùng had not + V3/ed.",
    },
    {
        prompt: "If Tom ___ English fluently, he could easily get a job at an international company.",
        options: ["spoke", "speaks", "will speak", "had spoken"],
        correct: 0,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có could easily get): mệnh đề If chia quá khứ đơn spoke.",
    },

    // Dạng 2: Chọn đáp án đúng nhất
    {
        prompt: "If you ___ the instructions carefully, you won't make any mistakes.",
        options: ["read", "will read", "had read", "would read"],
        correct: 0,
        explanation: "Câu điều kiện loại 1: mệnh đề If chia hiện tại đơn.",
    },
    {
        prompt: "If I ___ a bird, I would fly around the world.",
        options: ["am", "would be", "had been", "were"],
        correct: 3,
        explanation:
            "Câu điều kiện loại 2: giả định không có thật ở hiện tại, động từ to be dùng were.",
    },
    {
        prompt: "We ___ the project on time if our computer hadn't crashed last night.",
        options: ["will finish", "would finish", "would have finished", "had finished"],
        correct: 2,
        explanation:
            "Câu điều kiện loại 3: mệnh đề If có hadn't crashed (last night) nên mệnh đề chính dùng would have finished.",
    },
    {
        prompt: "___ you need any further assistance, please do not hesitate to call me.",
        options: ["Should", "Were", "Had", "If not"],
        correct: 0,
        explanation: "Đảo ngữ câu điều kiện loại 1: Should + S + V nguyên mẫu.",
    },
    {
        prompt: "She wouldn't feel so tired every day if she ___ to bed earlier.",
        options: ["goes", "went", "had gone", "will go"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có wouldn't feel): mệnh đề If chia quá khứ đơn went.",
    },
    {
        prompt: "If he ___ the map before leaving, he wouldn't have gotten lost in the forest.",
        options: ["checked", "checks", "would check", "had checked"],
        correct: 3,
        explanation:
            "Câu điều kiện loại 3 (mệnh đề chính có wouldn't have gotten): mệnh đề If chia quá khứ hoàn thành had checked.",
    },
    {
        prompt: "___ you stop smoking, your health will get worse.",
        options: ["If", "Should", "Unless", "Had"],
        correct: 2,
        explanation:
            "Unless mang nghĩa trừ khi: trừ khi bạn bỏ thuốc, sức khỏe bạn sẽ tệ hơn.",
    },
    {
        prompt: "If I ___ her phone number, I would call her to invite her to the party.",
        options: ["know", "knew", "had known", "would know"],
        correct: 1,
        explanation:
            "Câu điều kiện loại 2 (mệnh đề chính có would call): mệnh đề If chia quá khứ đơn knew.",
    },
    {
        prompt: "___ she listened to my advice, she wouldn't have made that terrible mistake.",
        options: ["If", "Were", "Had", "Should"],
        correct: 2,
        explanation:
            "Đảo ngữ câu điều kiện loại 3: Had + S + V3/ed (Had she listened...).",
    },
    {
        prompt: "If the bus doesn't come soon, I ___ a taxi to the office.",
        options: ["will take", "would take", "would have taken", "took"],
        correct: 0,
        explanation:
            "Câu điều kiện loại 1: mệnh đề If chia hiện tại đơn (doesn't come) nên mệnh đề chính dùng will + V.",
    },

    // Dạng 3: Viết lại câu bằng câu điều kiện, Unless hoặc đảo ngữ
    {
        prompt: 'Rewrite using Unless: "If you don\'t water the plants, they will die."',
        options: [
            "Unless you water the plants, they will die.",
            "Unless you don't water the plants, they will die.",
            "Unless you watered the plants, they will die.",
            "Unless you will water the plants, they will die.",
        ],
        correct: 0,
        explanation:
            "Unless đã mang nghĩa phủ định nên động từ theo sau chia khẳng định: Unless you water the plants.",
    },
    {
        prompt: 'Rewrite using a second conditional: "I don\'t have a car, so I have to take the bus to work every day."',
        options: [
            "If I have a car, I won't have to take the bus to work every day.",
            "If I had a car, I wouldn't have to take the bus to work every day.",
            "If I would have a car, I wouldn't have to take the bus to work every day.",
            "If I had had a car, I wouldn't have had to take the bus to work every day.",
        ],
        correct: 1,
        explanation:
            "Sự việc không có thật ở hiện tại nên dùng loại 2: If + quá khứ đơn, would + V nguyên mẫu.",
    },
    {
        prompt: 'Rewrite using a third conditional: "He woke up late, so he missed the train yesterday morning."',
        options: [
            "If he didn't wake up late, he wouldn't miss the train yesterday morning.",
            "If he doesn't wake up late, he won't miss the train yesterday morning.",
            "If he hadn't woken up late, he wouldn't have missed the train yesterday morning.",
            "If he wouldn't have woken up late, he wouldn't have missed the train yesterday morning.",
        ],
        correct: 2,
        explanation:
            "Sự việc không có thật trong quá khứ nên dùng loại 3: If + had + V3/ed, would have + V3/ed.",
    },
    {
        prompt: 'Rewrite using inversion: "If I were rich, I would travel to Europe every summer."',
        options: [
            "Were I am rich, I would travel to Europe every summer.",
            "If were I rich, I would travel to Europe every summer.",
            "Had I been rich, I would travel to Europe every summer.",
            "Were I rich, I would travel to Europe every summer.",
        ],
        correct: 3,
        explanation:
            "Đảo ngữ loại 2: Were + S + (to V-inf / Adj / N), S + would + V nguyên mẫu.",
    },
    {
        prompt: 'Rewrite using inversion: "If she had studied harder, she wouldn\'t have failed the exam."',
        options: [
            "Had she had studied harder, she wouldn't have failed the exam.",
            "Had she studies harder, she wouldn't have failed the exam.",
            "Were she studied harder, she wouldn't have failed the exam.",
            "Had she studied harder, she wouldn't have failed the exam.",
        ],
        correct: 3,
        explanation: "Đảo ngữ loại 3: Had + S + V3/ed, S + would have + V3/ed.",
    },

    // Dạng 4: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "If it rains tomorrow, we will cancel our outdoor barbecue party.",
            "If it will rain tomorrow, we will cancel our outdoor barbecue party.",
            "If it rained tomorrow, we will cancel our outdoor barbecue party.",
            "If it would rain tomorrow, we will cancel our outdoor barbecue party.",
        ],
        correct: 0,
        explanation:
            "Không dùng will trong mệnh đề If của câu điều kiện loại 1; dùng hiện tại đơn rains.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "If I would have more free time, I would learn to play the guitar.",
            "If I had more free time, I would learn to play the guitar.",
            "If I have more free time, I would learn to play the guitar.",
            "If I had had more free time, I would learn to play the guitar.",
        ],
        correct: 1,
        explanation:
            "Mệnh đề If của câu điều kiện loại 2 chia quá khứ đơn (had), không dùng would have.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She would have bought that dress if she had enough money yesterday.",
            "She would have bought that dress if she had had enough money yesterday.",
            "She would have bought that dress if she would have had enough money yesterday.",
            "She would have bought that dress if she has had enough money yesterday.",
        ],
        correct: 1,
        explanation:
            "Câu điều kiện loại 3 (yesterday, would have bought): mệnh đề If chia quá khứ hoàn thành, nên had enough thành had had enough.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Unless you don't study hard, you will not pass the final exam.",
            "Unless you didn't study hard, you will not pass the final exam.",
            "Unless you study hard, you will not pass the final exam.",
            "Unless you will study hard, you will not pass the final exam.",
        ],
        correct: 2,
        explanation:
            "Sau Unless luôn dùng động từ khẳng định vì Unless đã mang nghĩa phủ định.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "If he was you, he wouldn't lend money to a stranger.",
            "If he would be you, he wouldn't lend money to a stranger.",
            "If he is you, he wouldn't lend money to a stranger.",
            "If he were you, he wouldn't lend money to a stranger.",
        ],
        correct: 3,
        explanation:
            "Trong câu điều kiện loại 2, động từ to be chia là were cho tất cả các ngôi.",
    },
];

export const conditionalSentencesTemplate: Template = {
    id: "default-conditional-sentences",
    title: "Câu điều kiện loại 1, 2, 3 (Conditional Sentences)",
    description:
        "Công thức và cách dùng câu điều kiện loại 1, 2, 3, cách dùng Unless và đảo ngữ trong câu điều kiện.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Câu điều kiện loại 1, 2, 3 (Conditional Sentences)</h1>
<h2>Phần 1: Cấu trúc chung của câu điều kiện</h2>
<p>Câu điều kiện (Conditional Sentences) gồm có 2 mệnh đề:</p>
<ul><li><strong>Mệnh đề điều kiện (If-clause):</strong> nêu lên giả thiết, điều kiện.</li><li><strong>Mệnh đề chính (Main clause):</strong> nêu lên kết quả.</li></ul>
<p><strong>Lưu ý:</strong> nếu mệnh đề <code>If</code> đứng đầu câu thì giữa hai mệnh đề có dấu phẩy. Nếu mệnh đề chính đứng đầu câu thì không có dấu phẩy.</p>
<h2>Phần 2: Ba loại câu điều kiện cơ bản</h2>
<h3>1. Câu điều kiện loại 1 (First Conditional)</h3>
<ul><li><strong>Cách dùng:</strong> diễn tả một sự việc, hành động <strong>có thể xảy ra ở hiện tại hoặc tương lai</strong> (điều kiện có thật, khả năng xảy ra cao).</li><li><strong>Công thức chuẩn:</strong> <code>If + S + V (hiện tại đơn), S + will / can / may + V (nguyên mẫu)</code>.</li><li><strong>Biến thể phổ biến:</strong><ul><li>Dùng thì hiện tại tiếp diễn / hiện tại hoàn thành ở mệnh đề <em>If</em> để nhấn mạnh.</li><li>Dùng câu mệnh lệnh (<em>V-inf / Don't + V-inf</em>) ở mệnh đề chính.</li></ul></li><li><strong>Ví dụ:</strong><ul><li><em>If it rains tomorrow, we will stay at home.</em> (Nếu ngày mai trời mưa, chúng tôi sẽ ở nhà.)</li><li><em>If you finish your homework early, you can watch TV.</em></li></ul></li></ul>
<h3>2. Câu điều kiện loại 2 (Second Conditional)</h3>
<ul><li><strong>Cách dùng:</strong> diễn tả một giả thiết <strong>không có thật ở hiện tại</strong> hoặc <strong>khó có thể xảy ra ở tương lai</strong> (điều kiện trái với thực tế hiện tại, dùng để tưởng tượng hoặc đưa ra lời khuyên).</li><li><strong>Công thức chuẩn:</strong> <code>If + S + V (quá khứ đơn V2/ed), S + would / could / might + V (nguyên mẫu)</code>.</li><li><strong>Lưu ý cực kỳ quan trọng:</strong> trong mệnh đề <em>If</em> của câu điều kiện loại 2, động từ <strong>to be</strong> chia là <strong>were</strong> cho <strong>tất cả các ngôi</strong> (đặc biệt trong văn viết trang trọng và các bài thi).</li><li><strong>Ví dụ:</strong><ul><li><em>If I had a million dollars, I would buy a big house.</em> (Thực tế hiện tại: tôi không có 1 triệu đô.)</li><li><em>If I were you, I would accept that job offer.</em> (Đưa ra lời khuyên.)</li></ul></li></ul>
<h3>3. Câu điều kiện loại 3 (Third Conditional)</h3>
<ul><li><strong>Cách dùng:</strong> diễn tả một giả thiết <strong>không có thật trong quá khứ</strong> (điều kiện trái với sự việc đã xảy ra trong quá khứ, thường dùng để bày tỏ sự tiếc nuối, trách móc hoặc đánh giá lại sự việc).</li><li><strong>Công thức chuẩn:</strong> <code>If + S + had + V3/ed (quá khứ hoàn thành), S + would / could / might + have + V3/ed</code>.</li><li><strong>Ví dụ:</strong><ul><li><em>If I had studied harder, I would have passed the exam yesterday.</em> (Thực tế quá khứ: tôi đã không học chăm nên đã trượt.)</li><li><em>If she had left earlier, she wouldn't have missed the train.</em></li></ul></li></ul>
<h3>4. Bảng so sánh nhanh 3 loại câu điều kiện</h3>
<table><thead><tr><th>Loại</th><th>Mốc thời gian và tính chất</th><th>Mệnh đề If</th><th>Mệnh đề chính</th></tr></thead><tbody><tr><td><strong>Loại 1</strong></td><td>Có thật (hiện tại / tương lai)</td><td><code>V (s/es)</code></td><td><code>will / can / may + V-inf</code></td></tr><tr><td><strong>Loại 2</strong></td><td>Không có thật (hiện tại / tương lai)</td><td><code>V2/ed</code> (to be → were)</td><td><code>would / could / might + V-inf</code></td></tr><tr><td><strong>Loại 3</strong></td><td>Không có thật (quá khứ)</td><td><code>had + V3/ed</code></td><td><code>would / could / might + have + V3/ed</code></td></tr></tbody></table>
<h2>Phần 3: Kiến thức mở rộng quan trọng</h2>
<h3>5.1. Cách dùng Unless (trừ khi = If... not)</h3>
<ul><li><em>Unless</em> luôn mang nghĩa phủ định nên <strong>động từ theo sau Unless luôn chia ở dạng khẳng định</strong>.</li><li><strong>Ví dụ:</strong> <em>If you don't hurry, you will miss the bus.</em> ⇔ <em>Unless you hurry, you will miss the bus.</em></li></ul>
<h3>5.2. Đảo ngữ trong câu điều kiện (bỏ If)</h3>
<table><thead><tr><th>Loại</th><th>Công thức đảo ngữ</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>Loại 1</strong></td><td><code>Should + S + V-inf, S + will + V-inf</code></td><td><em>Should it rain tomorrow, we will cancel the trip.</em></td></tr><tr><td><strong>Loại 2</strong></td><td><code>Were + S + (to V-inf / Adj / N), S + would + V-inf</code></td><td><em>Were I you, I would tell the truth.</em></td></tr><tr><td><strong>Loại 3</strong></td><td><code>Had + S + V3/ed, S + would have + V3/ed</code></td><td><em>Had he known the truth, he wouldn't have been angry.</em></td></tr></tbody></table>
<h3>Bổ sung: câu điều kiện loại 0</h3>
<p>Khi diễn tả sự thật hiển nhiên hoặc quy luật khoa học, cả hai mệnh đề đều chia hiện tại đơn: <code>If + S + V (hiện tại đơn), S + V (hiện tại đơn)</code>. Ví dụ: <em>If you heat water to 100 degrees Celsius, it boils.</em></p>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
