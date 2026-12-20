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
            id: `adverbs-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `adverbs-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định từ được bổ nghĩa (động từ, tính từ, trạng từ hay cả câu), loại trạng từ và vị trí của nó trong câu.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `adverbs-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "She always listens ___ to the teacher's instructions in class.",
        options: ["careful", "carefully", "care", "caring"],
        correct: 1,
        explanation: "Cần trạng từ carefully để bổ nghĩa cho động từ thường listens.",
    },
    {
        prompt: "My father ___ drinks coffee after 5 PM because it keeps him awake.",
        options: ["always", "usually", "often", "never"],
        correct: 3,
        explanation:
            "Cà phê làm ông thức nên ông không bao giờ uống sau 5 giờ chiều: never là nghĩa phù hợp.",
    },
    {
        prompt: "We should go ___ because it's starting to rain heavily.",
        options: ["inside", "quietly", "lately", "easily"],
        correct: 0,
        explanation:
            "Inside là trạng từ chỉ nơi chốn: vào bên trong nhà vì trời sắp mưa to.",
    },
    {
        prompt: "This suitcase is not big ___ for all my winter clothes.",
        options: ["too", "very", "enough", "quite"],
        correct: 2,
        explanation: "Enough đứng sau tính từ big: big enough (đủ lớn).",
    },
    {
        prompt: "___, I will visit my grandparents in the countryside next weekend.",
        options: ["Loudly", "Perhaps", "Slowly", "Hardly"],
        correct: 1,
        explanation: "Perhaps là trạng từ chỉ khả năng và thường đứng đầu câu.",
    },
    {
        prompt: "The team worked ___ to finish the project before the tight deadline.",
        options: ["hardly", "harden", "hardness", "hard"],
        correct: 3,
        explanation: "Trạng từ của chăm chỉ là hard; hardly có nghĩa là hầu như không.",
    },
    {
        prompt: "Have you heard any news from David ___?",
        options: ["lately", "late", "later", "latest"],
        correct: 0,
        explanation:
            "Lately nghĩa là gần đây và thường dùng với thì hiện tại hoàn thành.",
    },
    {
        prompt: "She answered all the interview questions ___ than the other candidates.",
        options: [
            "confidentlier",
            "more confident",
            "more confidently",
            "most confidently",
        ],
        correct: 2,
        explanation:
            "Confidently là trạng từ dài nên so sánh hơn dùng more confidently + than.",
    },
    {
        prompt: "Of all the athletes in the competition, Tom jumped ___.",
        options: ["higher", "the highest", "more high", "the most high"],
        correct: 1,
        explanation:
            "Of all... là so sánh nhất; high là trạng từ ngắn nên dùng the highest.",
    },
    {
        prompt: "___, the weather was terrible throughout our entire beach vacation.",
        options: ["Unfortunate", "Fortunately", "Fortune", "Unfortunately"],
        correct: 3,
        explanation:
            "Trạng từ bổ nghĩa toàn câu mang nghĩa tiêu cực: Unfortunately (thật không may).",
    },
    {
        prompt: "You will ___ pass the exam if you keep studying this hard.",
        options: ["definitely", "definite", "definition", "defining"],
        correct: 0,
        explanation:
            "Trạng từ chỉ sự chắc chắn definitely đứng giữa will và động từ pass.",
    },
    {
        prompt: "He speaks French very ___ because he lived in Paris for ten years.",
        options: ["good", "better", "well", "best"],
        correct: 2,
        explanation: "Bổ nghĩa cho động từ thường speaks dùng well (không dùng good).",
    },
    {
        prompt: "The dog barked ___ at the stranger standing outside the gate.",
        options: ["loud", "loudly", "loudness", "louder"],
        correct: 1,
        explanation: "Cần trạng từ loudly để bổ nghĩa cho động từ thường barked.",
    },
    {
        prompt: "They ___ ever go to the cinema because they prefer watching movies at home.",
        options: ["hard", "near", "nearly", "hardly"],
        correct: 3,
        explanation: "Cụm cố định hardly ever nghĩa là hầu như không bao giờ.",
    },
    {
        prompt: "The students behaved ___ during the school trip.",
        options: ["politely", "polite", "politeness", "impolite"],
        correct: 0,
        explanation: "Cần trạng từ politely để bổ nghĩa cho động từ thường behaved.",
    },
    {
        prompt: "The bus arrived ___, so we missed the beginning of the concert.",
        options: ["lately", "latest", "late", "laterly"],
        correct: 2,
        explanation:
            "Late nghĩa là muộn (dẫn đến lỡ buổi hòa nhạc); lately nghĩa là gần đây.",
    },
    {
        prompt: "I ___ finished reading the entire novel in just one day.",
        options: ["near", "nearly", "nearby", "nears"],
        correct: 1,
        explanation: "Nearly nghĩa là gần như, suýt; near nghĩa là gần.",
    },
    {
        prompt: "He drives much ___ now than he did when he first got his license.",
        options: ["carefully", "more careful", "most carefully", "more carefully"],
        correct: 3,
        explanation:
            "Carefully là trạng từ dài nên so sánh hơn dùng more carefully để bổ nghĩa cho drives.",
    },
    {
        prompt: "My grandmother greeted us in a very ___ way.",
        options: ["friendly", "friendlily", "friend", "friendship"],
        correct: 0,
        explanation:
            "Đứng trước danh từ way cần tính từ; friendly tận cùng -ly nhưng là tính từ.",
    },
    {
        prompt: "She plays the piano ___ of all the students in the music academy.",
        options: ["well", "better", "the best", "the most well"],
        correct: 2,
        explanation: "So sánh nhất bất quy tắc của trạng từ well là the best.",
    },
    {
        prompt: "___, I don't think this new marketing strategy will work.",
        options: ["Honest", "Honestly", "Honesty", "Dishonest"],
        correct: 1,
        explanation:
            "Trạng từ bổ nghĩa toàn câu đứng đầu câu: Honestly (thành thật mà nói).",
    },
    {
        prompt: "The coffee is ___ hot to drink right now.",
        options: ["enough", "much", "lot", "too"],
        correct: 3,
        explanation: "Cấu trúc too + adj + to-V: quá nóng để uống.",
    },
    {
        prompt: "Look! The children are playing happily ___.",
        options: ["downstairs", "yesterday", "carefully", "always"],
        correct: 0,
        explanation:
            "Downstairs là trạng từ chỉ nơi chốn, đứng sau động từ playing happily.",
    },
    {
        prompt: "She will ___ join us for dinner if she finishes her work on time.",
        options: ["probable", "probability", "probably", "improbably"],
        correct: 2,
        explanation: "Trạng từ chỉ khả năng probably đứng giữa will và động từ join.",
    },
    {
        prompt: "The machine stops ___ whenever there is a power overload.",
        options: ["automatic", "automatically", "automatical", "automated"],
        correct: 1,
        explanation:
            "Tính từ tận cùng -ic thêm -ally để thành trạng từ: automatic → automatically.",
    },
    {
        prompt: "Our new manager spoke to the staff very ___.",
        options: ["gentle", "gentleness", "more gentle", "gently"],
        correct: 3,
        explanation:
            "Cần trạng từ bổ nghĩa cho động từ spoke; gentle bỏ -e thêm -y thành gently.",
    },
    {
        prompt: "You need to run ___ if you want to catch the last train.",
        options: ["fast", "fastly", "fasterly", "more fast"],
        correct: 0,
        explanation: "Fast vừa là tính từ vừa là trạng từ; không tồn tại từ fastly.",
    },
    {
        prompt: "The soup tastes ___; did you add too much salt?",
        options: ["badly", "worse", "bad", "worstly"],
        correct: 2,
        explanation:
            "Tastes là linking verb nên theo sau phải là tính từ bad, không dùng trạng từ.",
    },
    {
        prompt: "He ___ remembers to lock the front door before going to bed.",
        options: ["is always", "always", "always is", "does always"],
        correct: 1,
        explanation: "Trạng từ tần suất always đứng trước động từ thường remembers.",
    },
    {
        prompt: "___, we were able to find a taxi right before the storm began.",
        options: ["Lucky", "Unluckily", "Luck", "Luckily"],
        correct: 3,
        explanation:
            "Trạng từ bổ nghĩa toàn câu mang nghĩa tích cực: Luckily (may mắn thay).",
    },

    // Dạng 2: Chuyển tính từ sang trạng từ
    {
        prompt: 'Which is the correct adverb form of the adjective "angry"?',
        options: ["angryly", "angrily", "angrly", "angrilly"],
        correct: 1,
        explanation: "Tính từ tận cùng -y đổi y thành i rồi thêm -ly: angry → angrily.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "simple"?',
        options: ["simplely", "simpley", "simply", "simplly"],
        correct: 2,
        explanation: "Tính từ tận cùng -le bỏ -e thêm -y: simple → simply.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "dramatic"?',
        options: ["dramaticly", "dramaticaly", "dramaticlly", "dramatically"],
        correct: 3,
        explanation: "Tính từ tận cùng -ic thêm -ally: dramatic → dramatically.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "good"?',
        options: ["well", "goodly", "gooly", "goodily"],
        correct: 0,
        explanation: "Good là trường hợp bất quy tắc, trạng từ tương ứng là well.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "careful"?',
        options: ["carefuly", "carefully", "carefulling", "carefulness"],
        correct: 1,
        explanation:
            "Quy tắc chung: tính từ + -ly, careful → carefully (giữ đủ hai chữ l).",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "easy"?',
        options: ["easyly", "easly", "easily", "easiley"],
        correct: 2,
        explanation: "Tính từ tận cùng -y đổi y thành i rồi thêm -ly: easy → easily.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "comfortable"?',
        options: ["comfortablely", "comfortabley", "comfortablly", "comfortably"],
        correct: 3,
        explanation: "Tính từ tận cùng -le bỏ -e thêm -y: comfortable → comfortably.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "tragic"?',
        options: ["tragically", "tragicly", "tragicaly", "tragicily"],
        correct: 0,
        explanation: "Tính từ tận cùng -ic thêm -ally: tragic → tragically.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "public"?',
        options: ["publically", "publicly", "publicaly", "publicely"],
        correct: 1,
        explanation: "Public là ngoại lệ của quy tắc -ic + -ally; trạng từ là publicly.",
    },
    {
        prompt: 'Which is the correct adverb form of the adjective "fast"?',
        options: ["fastly", "fastily", "fast", "faster"],
        correct: 2,
        explanation:
            "Fast là trạng từ bất quy tắc, giữ nguyên dạng với tính từ (không thêm -ly).",
    },

    // Dạng 3: So sánh hơn / so sánh nhất của trạng từ
    {
        prompt: "He arrived ___ than everyone else to help set up the room.",
        options: ["earlier", "more early", "earliest", "the earliest"],
        correct: 0,
        explanation:
            "Early là trạng từ ngắn nên so sánh hơn là earlier (đổi y thành i, thêm -er).",
    },
    {
        prompt: "Of all the dancers, Elena moved ___.",
        options: [
            "more gracefully",
            "most graceful",
            "more graceful",
            "the most gracefully",
        ],
        correct: 3,
        explanation:
            "Of all the dancers là so sánh nhất; gracefully là trạng từ dài nên dùng the most gracefully.",
    },
    {
        prompt: "You should drive ___ when the roads are wet and slippery.",
        options: ["slowlier", "most slowly", "more slowly", "slowest"],
        correct: 2,
        explanation:
            "Slowly là trạng từ dài (đuôi -ly) nên so sánh hơn dùng more slowly.",
    },
    {
        prompt: "My brother speaks English ___ than I do.",
        options: ["better", "more well", "gooder", "best"],
        correct: 0,
        explanation: "So sánh hơn bất quy tắc của well là better.",
    },
    {
        prompt: "Among the three teams, our team performed ___ in the first round.",
        options: ["worse", "the worst", "the most badly", "more badly"],
        correct: 1,
        explanation:
            "Among the three teams là so sánh nhất; so sánh nhất bất quy tắc của badly là the worst.",
    },
    {
        prompt: "Could you please speak a little ___? I can't hear you at the back.",
        options: ["loudlier", "most loudly", "loud more", "more loudly"],
        correct: 3,
        explanation: "Loudly là trạng từ dài nên so sánh hơn dùng more loudly.",
    },
    {
        prompt: "She finished the marathon ___ than her personal best last year.",
        options: ["fastest", "more fast", "faster", "fastlier"],
        correct: 2,
        explanation: "Fast là trạng từ ngắn nên so sánh hơn là faster, đi với than.",
    },
    {
        prompt: "Out of all the speakers, Dr. Smith explained the concept ___.",
        options: ["the most clearly", "more clearly", "the clearest", "most clear"],
        correct: 0,
        explanation:
            "Out of all the speakers là so sánh nhất; clearly là trạng từ dài nên dùng the most clearly.",
    },

    // Dạng 4: Trật tự trạng từ cuối câu M - P - T
    {
        prompt: "Choose the sentence with the correct order of adverbs (Manner – Place – Time).",
        options: [
            "She played the guitar beautifully at the club last night.",
            "She played the guitar last night beautifully at the club.",
            "She played the guitar at the club beautifully last night.",
            "She played the guitar last night at the club beautifully.",
        ],
        correct: 0,
        explanation:
            "Trật tự M – P – T: beautifully (cách thức) → at the club (nơi chốn) → last night (thời gian).",
    },
    {
        prompt: "Choose the sentence with the correct order of adverbs (Manner – Place – Time).",
        options: [
            "The children ran this morning across the park quickly.",
            "The children ran quickly across the park this morning.",
            "The children ran across the park quickly this morning.",
            "The children ran this morning quickly across the park.",
        ],
        correct: 1,
        explanation: "Trật tự M – P – T: quickly → across the park → this morning.",
    },
    {
        prompt: "Choose the sentence with the correct order of adverbs (Manner – Place – Time).",
        options: [
            "We studied all afternoon in the library quietly.",
            "We studied in the library quietly all afternoon.",
            "We studied quietly in the library all afternoon.",
            "We studied all afternoon quietly in the library.",
        ],
        correct: 2,
        explanation: "Trật tự M – P – T: quietly → in the library → all afternoon.",
    },
    {
        prompt: "Choose the sentence with the correct order of adverbs (Manner – Place – Time).",
        options: [
            "He worked yesterday in his office hard.",
            "He worked in his office hard yesterday.",
            "He worked yesterday hard in his office.",
            "He worked hard in his office yesterday.",
        ],
        correct: 3,
        explanation: "Trật tự M – P – T: hard → in his office → yesterday.",
    },

    // Dạng 5: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The baby slept peacefully in his crib while his mother was cooking.",
            "The baby slept peaceful in his crib while his mother was cooking.",
            "The baby slept peace in his crib while his mother was cooking.",
            "The baby slept more peaceful in his crib while his mother was cooking.",
        ],
        correct: 0,
        explanation: "Cần trạng từ peacefully để bổ nghĩa cho động từ thường slept.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "He studies very hardly because he wants to win a scholarship.",
            "He studies very hard because he wants to win a scholarship.",
            "He studies very harder because he wants to win a scholarship.",
            "He studies very hardness because he wants to win a scholarship.",
        ],
        correct: 1,
        explanation:
            "Hardly nghĩa là hầu như không nên sai nghĩa câu; trạng từ chỉ sự chăm chỉ là hard.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She is enough old to travel abroad by herself.",
            "She is enoughly old to travel abroad by herself.",
            "She is old enough to travel abroad by herself.",
            "She is old enoughly to travel abroad by herself.",
        ],
        correct: 2,
        explanation: "Enough đứng sau tính từ: old enough.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "They arrived at the airport lately, so they missed their flight.",
            "They arrived at the airport latest, so they missed their flight.",
            "They arrived at the airport laterly, so they missed their flight.",
            "They arrived at the airport late, so they missed their flight.",
        ],
        correct: 3,
        explanation:
            "Late nghĩa là muộn (dẫn đến lỡ chuyến bay); lately nghĩa là gần đây.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "My dog ran fast across the yard to catch the tennis ball.",
            "My dog ran fastly across the yard to catch the tennis ball.",
            "My dog ran fastily across the yard to catch the tennis ball.",
            "My dog ran fasterly across the yard to catch the tennis ball.",
        ],
        correct: 0,
        explanation: "Không tồn tại từ fastly; fast vừa là tính từ vừa là trạng từ.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Unfortunate, nobody remembered to bring an umbrella to the picnic.",
            "Unfortunately, nobody remembered to bring an umbrella to the picnic.",
            "Unfortune, nobody remembered to bring an umbrella to the picnic.",
            "Unfortunateness, nobody remembered to bring an umbrella to the picnic.",
        ],
        correct: 1,
        explanation:
            "Trạng từ bổ nghĩa toàn câu đứng đầu câu, sau đó có dấu phẩy: Unfortunately.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The teacher spoke clearer than before so that everyone could understand.",
            "The teacher spoke more clear than before so that everyone could understand.",
            "The teacher spoke more clearly than before so that everyone could understand.",
            "The teacher spoke most clearly than before so that everyone could understand.",
        ],
        correct: 2,
        explanation:
            "Bổ nghĩa cho động từ spoke phải dùng trạng từ; clearly là trạng từ dài nên dùng more clearly.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She danced more graceful than all the other performers on stage.",
            "She danced most gracefully than all the other performers on stage.",
            "She danced gracefuller than all the other performers on stage.",
            "She danced more gracefully than all the other performers on stage.",
        ],
        correct: 3,
        explanation: "Bổ nghĩa cho động từ danced phải dùng trạng từ: more gracefully.",
    },
];

export const adverbsTemplate: Template = {
    id: "default-adverbs",
    title: "Trạng từ trong tiếng Anh (Adverbs)",
    description:
        "14 chủ điểm về trạng từ: phân loại, vị trí, quy tắc đuôi -ly, so sánh, phân biệt với tính từ và trạng từ bổ nghĩa cho toàn câu.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Trạng từ trong tiếng Anh (Adverbs)</h1>
<h2>Phần 1: Phân loại trạng từ</h2>
<h3>1. Các loại trạng từ (Types of Adverbs)</h3>
<p>Trạng từ (Adverb - Adv) là từ loại dùng để bổ nghĩa cho <strong>động từ</strong>, <strong>tính từ</strong>, một <strong>trạng từ khác</strong> hoặc <strong>cả một câu</strong>. Dựa vào chức năng, trạng từ chia thành các nhóm chính: <strong>cách thức</strong> (Manner), <strong>tần suất</strong> (Frequency), <strong>thời gian</strong> (Time), <strong>nơi chốn</strong> (Place), <strong>mức độ</strong> (Degree), <strong>khả năng</strong> (Probability), <strong>sự chắc chắn</strong> (Certainty) và <strong>bổ nghĩa cho toàn câu</strong> (Sentence Adverbs).</p>
<h3>2. Trạng từ chỉ cách thức (Adverbs of Manner)</h3>
<p>Miêu tả <em>cách thức</em> một hành động được thực hiện, trả lời cho câu hỏi <strong>How?</strong>. Ví dụ: <em>quickly, slowly, carefully, carelessly, beautifully, loudly, silently, well, fast, hard</em>.</p>
<ul><li><em>She speaks English fluently.</em></li><li><em>He drove carefully in the heavy rain.</em></li></ul>
<h3>3. Trạng từ chỉ tần suất (Adverbs of Frequency)</h3>
<p>Diễn tả <em>mức độ thường xuyên</em> của hành động, trả lời cho câu hỏi <strong>How often?</strong>. Thang đo phổ biến từ 100% đến 0%:</p>
<table><thead><tr><th>Trạng từ</th><th>Mức độ</th><th>Nghĩa</th></tr></thead><tbody><tr><td><em>always</em></td><td>100%</td><td>luôn luôn</td></tr><tr><td><em>usually</em></td><td>80-90%</td><td>thường xuyên</td></tr><tr><td><em>often / frequently</em></td><td>60-70%</td><td>thường</td></tr><tr><td><em>sometimes / occasionally</em></td><td>30-50%</td><td>thỉnh thoảng</td></tr><tr><td><em>seldom / rarely / hardly ever</em></td><td>5-15%</td><td>hiếm khi</td></tr><tr><td><em>never</em></td><td>0%</td><td>không bao giờ</td></tr></tbody></table>
<p><strong>Vị trí:</strong> đứng <strong>trước động từ thường</strong>, <strong>sau động từ to be</strong> và <strong>giữa trợ động từ với động từ chính</strong>. Ví dụ: <em>He always wakes up early. She is never late.</em></p>
<h3>4. Trạng từ chỉ thời gian (Adverbs of Time)</h3>
<p>Cho biết hành động xảy ra <em>khi nào</em> hoặc <em>trong bao lâu</em>, trả lời cho câu hỏi <strong>When? / How long?</strong>. Ví dụ: <em>now, today, yesterday, tomorrow, soon, later, already, yet, still, recently, lately, immediately</em>.</p>
<p><strong>Vị trí:</strong> thường đứng <strong>cuối câu</strong>, hoặc <strong>đầu câu</strong> để nhấn mạnh.</p>
<h3>5. Trạng từ chỉ nơi chốn (Adverbs of Place)</h3>
<p>Cho biết hành động xảy ra <em>ở đâu</em> hoặc <em>theo hướng nào</em>, trả lời cho câu hỏi <strong>Where?</strong>. Ví dụ: <em>here, there, everywhere, nowhere, inside, outside, upstairs, downstairs, abroad, away, nearby</em>.</p>
<p><strong>Vị trí:</strong> thường đứng <strong>sau động từ</strong> hoặc <strong>sau tân ngữ</strong> (nếu có). Ví dụ: <em>She went upstairs. Put the box there.</em></p>
<h3>6. Trạng từ chỉ mức độ (Adverbs of Degree)</h3>
<p>Chỉ mức độ, cường độ của tính từ, động từ hoặc trạng từ khác, trả lời cho câu hỏi <strong>How much? / To what extent?</strong>. Ví dụ: <em>very, too, extremely, quite, fairly, rather, really, almost, nearly, completely, absolutely, enough</em>.</p>
<p><strong>Lưu ý vị trí của <em>enough</em>:</strong> đứng <strong>SAU tính từ / trạng từ</strong> nhưng đứng <strong>TRƯỚC danh từ</strong>: <em>tall enough, run fast enough, enough money</em>.</p>
<h3>7. Trạng từ chỉ khả năng (Adverbs of Probability)</h3>
<p>Diễn tả khả năng có thể xảy ra của một sự việc (không chắc chắn 100%). Ví dụ: <em>maybe, perhaps, probably, possibly, likely</em>.</p>
<ul><li><code>maybe / perhaps</code> thường đứng <strong>đầu câu</strong>.</li><li><code>probably / possibly</code> thường đứng <strong>sau to be / trợ động từ</strong>, hoặc <strong>trước động từ thường</strong>: <em>She will probably arrive late.</em></li></ul>
<h2>Phần 2: Vị trí và cách thành lập trạng từ</h2>
<h3>8. Vị trí của trạng từ (Position of Adverbs)</h3>
<ol><li><strong>Đầu câu (front position):</strong> thường dùng cho trạng từ nối, trạng từ bổ nghĩa toàn câu hoặc nhấn mạnh thời gian. <em>Yesterday, I met Tom. Fortunately, nobody was hurt.</em></li><li><strong>Giữa câu (mid position):</strong> thường dùng cho trạng từ tần suất, mức độ, khả năng/chắc chắn. <em>He always wakes up early. She is definitely right.</em></li><li><strong>Cuối câu (end position):</strong> khi có nhiều trạng từ đứng cuối câu, sắp xếp theo quy tắc <code>M – P – T</code> (<strong>Manner → Place → Time</strong>). Ví dụ: <em>She sang beautifully (Manner) at the concert (Place) last night (Time).</em></li></ol>
<h3>9. Cách thành lập trạng từ với đuôi -ly (Adverb Formation)</h3>
<ol><li><strong>Quy tắc chung:</strong> <code>Tính từ + -ly</code>: <em>quick → quickly, slow → slowly, careful → carefully</em>.</li><li><strong>Tính từ tận cùng bằng <code>-y</code>:</strong> đổi <code>-y</code> thành <code>-i</code> rồi thêm <code>-ly</code>: <em>happy → happily, easy → easily, angry → angrily</em>.</li><li><strong>Tính từ tận cùng bằng <code>-le</code>:</strong> bỏ <code>-e</code> và thêm <code>-y</code>: <em>simple → simply, gentle → gently, comfortable → comfortably</em>.</li><li><strong>Tính từ tận cùng bằng <code>-ic</code>:</strong> thêm <code>-ally</code>: <em>automatic → automatically, tragic → tragically</em>. Ngoại lệ: <em>public → publicly</em>.</li><li><strong>Trạng từ bất quy tắc (không thêm -ly):</strong> <em>good → well; fast → fast; hard → hard; late → late; early → early</em>.</li></ol>
<p><strong>Cặp trạng từ dễ nhầm nghĩa:</strong></p>
<table><thead><tr><th>Trạng từ</th><th>Nghĩa</th><th>Trạng từ</th><th>Nghĩa</th></tr></thead><tbody><tr><td><em>hard</em></td><td>chăm chỉ, mạnh</td><td><em>hardly</em></td><td>hầu như không</td></tr><tr><td><em>late</em></td><td>muộn</td><td><em>lately</em></td><td>gần đây</td></tr><tr><td><em>near</em></td><td>gần</td><td><em>nearly</em></td><td>gần như, suýt</td></tr></tbody></table>
<h2>Phần 3: So sánh với trạng từ</h2>
<h3>10. So sánh hơn (Comparative Adverbs)</h3>
<ul><li><strong>Trạng từ ngắn</strong> (1 âm tiết, trùng dạng với tính từ: <em>fast, hard, late, early, soon</em>): <code>S1 + V + adv-er + than + S2</code>. Ví dụ: <em>He runs faster than me.</em></li><li><strong>Trạng từ dài</strong> (thường có đuôi <code>-ly</code>): <code>S1 + V + more + adv + than + S2</code>. Ví dụ: <em>She speaks more fluently than before.</em></li><li><strong>Bất quy tắc:</strong> <em>well → better; badly → worse; far → farther / further; little → less; much → more</em>.</li></ul>
<h3>11. So sánh nhất (Superlative Adverbs)</h3>
<ul><li><strong>Trạng từ ngắn:</strong> <code>S + V + (the) + adv-est</code>. Ví dụ: <em>He ran (the) fastest in the race.</em></li><li><strong>Trạng từ dài:</strong> <code>S + V + (the) + most + adv</code>. Ví dụ: <em>Anna answered (the) most confidently of all.</em></li><li><strong>Bất quy tắc:</strong> <em>well → the best; badly → the worst; far → the farthest / the furthest</em>.</li></ul>
<h2>Phần 4: Phân biệt và trạng từ đặc biệt</h2>
<h3>12. Phân biệt trạng từ và tính từ (Adverbs vs Adjectives)</h3>
<table><thead><tr><th>Tiêu chí</th><th>Tính từ (Adjective)</th><th>Trạng từ (Adverb)</th></tr></thead><tbody><tr><td><strong>Bổ nghĩa cho</strong></td><td>Danh từ / Đại từ</td><td>Động từ thường, tính từ, trạng từ khác, cả câu</td></tr><tr><td><strong>Đứng sau</strong></td><td>Động từ liên kết (<em>be, look, feel, smell, taste, sound, seem, become</em>)</td><td>Động từ thường (<em>run, speak, work, drive...</em>)</td></tr><tr><td><strong>Ví dụ</strong></td><td><em>He is a careful driver.</em></td><td><em>He drives carefully.</em></td></tr><tr><td><strong>Ngoại lệ đuôi <code>-ly</code></strong></td><td><em>friendly, lovely, lonely, silly, daily, weekly</em> là <strong>TÍNH TỪ</strong>.</td><td>Để dùng như trạng từ: <em>in a friendly way</em>.</td></tr></tbody></table>
<h3>13. Trạng từ chỉ sự chắc chắn (Adverbs of Certainty)</h3>
<p>Khẳng định mức độ chắc chắn cao về một sự việc. Ví dụ: <em>definitely, certainly, surely, undoubtedly, clearly, obviously</em>.</p>
<p><strong>Vị trí:</strong> đứng sau <em>to be / trợ động từ</em> (<em>She will definitely win</em>), hoặc trước <em>động từ thường</em> (<em>I certainly agree with you</em>).</p>
<h3>14. Trạng từ bổ nghĩa cho toàn câu (Sentence Adverbs)</h3>
<p>Thể hiện thái độ, quan điểm hoặc đánh giá của người nói về <strong>toàn bộ mệnh đề phía sau</strong>. Thường đứng <strong>đầu câu</strong> và ngăn cách với mệnh đề chính bằng <strong>dấu phẩy</strong>.</p>
<p>Ví dụ: <em>Fortunately (may mắn thay), Unfortunately (thật không may), Surprisingly (đáng ngạc nhiên thay), Honestly (thành thật mà nói), Obviously (rõ ràng là), Actually (thực ra là)</em>. Câu mẫu: <em>Fortunately, no one was injured in the accident.</em></p>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
