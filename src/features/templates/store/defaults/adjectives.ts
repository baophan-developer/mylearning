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
            id: `adjectives-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `adjectives-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định loại tính từ, vị trí của tính từ và cấu trúc so sánh hoặc giới từ đi kèm trong câu.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `adjectives-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "There is very ___ water left in the bottle, so we need to buy more.",
        options: ["few", "a few", "little", "many"],
        correct: 2,
        explanation:
            "Water là danh từ không đếm được; ngữ cảnh cần mua thêm nên dùng little (rất ít, gần như không có).",
    },
    {
        prompt: "Look at ___ dark clouds over there on the horizon!",
        options: ["those", "this", "these", "that"],
        correct: 0,
        explanation:
            "Dark clouds là danh từ số nhiều và over there chỉ nơi xa nên dùng those.",
    },
    {
        prompt: "The dog hurt ___ paw while jumping over the wooden fence.",
        options: ["it", "it's", "itself", "its"],
        correct: 3,
        explanation:
            "Tính từ sở hữu its đứng trước danh từ paw; it's chỉ là viết tắt của it is / it has.",
    },
    {
        prompt: "___ jacket is this on the chair? Is it Mark's or David's?",
        options: ["Which", "Whose", "What", "Who"],
        correct: 1,
        explanation: "Whose + N dùng để hỏi về sự sở hữu: chiếc áo khoác của ai.",
    },
    {
        prompt: "I love eating ___ food whenever I visit Hanoi.",
        options: ["vietnamese", "Vietnam", "Vietnamese", "Vietnams"],
        correct: 2,
        explanation:
            "Tính từ riêng được tạo từ danh từ riêng và luôn viết hoa chữ cái đầu: Vietnamese food.",
    },
    {
        prompt: "We stayed at a ___ hotel near the beach during our summer holiday.",
        options: ["five-star", "five-stars", "five stars", "five-stared"],
        correct: 0,
        explanation:
            "Tính từ ghép Number + Singular Noun nối bằng gạch nối, danh từ star giữ nguyên số ít.",
    },
    {
        prompt: "Is there ___ in the newspaper about the economic summit?",
        options: [
            "interesting anything",
            "anything interesting",
            "anything interested",
            "interested anything",
        ],
        correct: 1,
        explanation:
            "Tính từ đứng sau đại từ bất định (anything); đuôi -ing chỉ tính chất của thông tin.",
    },
    {
        prompt: "She bought a ___ dress for her sister's wedding.",
        options: ["silk long red", "red long silk", "long silk red", "long red silk"],
        correct: 3,
        explanation: "Trật tự OSASCOMP: Size (long) → Color (red) → Material (silk).",
    },
    {
        prompt: "The homemade pizza smells ___! I can't wait to taste it.",
        options: ["delicious", "deliciously", "delicacy", "delight"],
        correct: 0,
        explanation:
            "Smell là linking verb nên theo sau phải là tính từ delicious, không dùng trạng từ.",
    },
    {
        prompt:
            "My younger brother is really proud ___ his achievements in the math competition.",
        options: ["about", "with", "of", "for"],
        correct: 2,
        explanation: "Cụm tính từ cố định: proud of (tự hào về).",
    },
    {
        prompt: "This laptop is ___ than my old one, so it runs much faster.",
        options: ["powerfuler", "most powerful", "as powerful", "more powerful"],
        correct: 3,
        explanation:
            "Powerful là tính từ dài nên so sánh hơn dùng more + adj + than.",
    },
    {
        prompt: "Everest is ___ mountain in the world.",
        options: ["higher", "the highest", "the higher", "highest"],
        correct: 1,
        explanation:
            "Tính từ ngắn high ở so sánh nhất là the highest, bắt buộc có mạo từ the.",
    },
    {
        prompt:
            "Learning Spanish is not as ___ as learning Chinese for most English speakers.",
        options: ["difficult", "more difficult", "most difficult", "difficulty"],
        correct: 0,
        explanation:
            "So sánh bằng phủ định dùng not as + adj nguyên mẫu + as.",
    },
    {
        prompt:
            "The ___ you practice speaking English, the ___ confident you will become.",
        options: [
            "more / most",
            "most / more",
            "more / more",
            "harder / most",
        ],
        correct: 2,
        explanation:
            "So sánh kép: The more + S + V, the more + adj + S + V.",
    },
    {
        prompt: "The students were ___ by the complicated physics problem.",
        options: ["confusing", "confused", "confuse", "confusion"],
        correct: 1,
        explanation:
            "Diễn tả cảm giác bị tác động của con người (the students) nên dùng đuôi -ed.",
    },
    {
        prompt: "After running a full marathon, all the runners felt ___.",
        options: [
            "very exhausted",
            "extremely exhausted",
            "fairly exhausted",
            "absolutely exhausted",
        ],
        correct: 3,
        explanation:
            "Exhausted (kiệt sức) là tính từ tuyệt đối nên đi với absolutely, không dùng very/extremely/fairly.",
    },
    {
        prompt: "___ bag do you want to take, the black one or the brown one?",
        options: ["What", "Whose", "Which", "How"],
        correct: 2,
        explanation:
            "Có sự lựa chọn giới hạn giữa hai chiếc túi (the black one or the brown one) nên dùng Which.",
    },
    {
        prompt: "He is a ___ boy who always helps his parents with housework.",
        options: ["ten-years-old", "ten-year-old", "ten year old", "ten-year-olds"],
        correct: 1,
        explanation:
            "Tính từ ghép chỉ tuổi đứng trước danh từ: danh từ year giữ nguyên số ít, nối bằng gạch nối.",
    },
    {
        prompt: "My grandfather has a ___ table in his living room.",
        options: [
            "antique round wooden",
            "wooden antique round",
            "round antique wooden",
            "wooden round antique",
        ],
        correct: 0,
        explanation:
            "Trật tự OSASCOMP: Age (antique) → Shape (round) → Material (wooden).",
    },
    {
        prompt: "The boss got ___ when he heard about the delay in the project.",
        options: ["angrily", "anger", "angeredly", "angry"],
        correct: 3,
        explanation: "Get là linking verb nên theo sau là tính từ angry.",
    },
    {
        prompt: "Sarah is fond ___ playing the violin in her free time.",
        options: ["in", "of", "at", "with"],
        correct: 1,
        explanation: "Cụm tính từ cố định: fond of (thích, say mê).",
    },
    {
        prompt: "Today is ___ hotter than yesterday; let's turn on the air conditioner.",
        options: ["much", "very", "more", "so"],
        correct: 0,
        explanation:
            "Much đứng trước so sánh hơn để nhấn mạnh: much hotter. Very không dùng trước so sánh hơn.",
    },
    {
        prompt: "Of all the candidates, Anna is ___ for the marketing manager position.",
        options: [
            "the more suitable",
            "more suitable",
            "the most suitable",
            "most suitable",
        ],
        correct: 2,
        explanation:
            "Of all the candidates là so sánh nhất; suitable là tính từ dài nên dùng the most suitable.",
    },
    {
        prompt: "Modern technology is becoming ___ advanced every single year.",
        options: [
            "most and most",
            "more and most",
            "advanced and advanced",
            "more and more",
        ],
        correct: 3,
        explanation:
            "So sánh kép tăng tiến với tính từ dài dùng more and more + adj.",
    },
    {
        prompt:
            "It was such an ___ documentary that we couldn't take our eyes off the screen.",
        options: ["amazing", "amazed", "amaze", "amazement"],
        correct: 0,
        explanation:
            "Miêu tả bản chất của bộ phim tài liệu (documentary) nên dùng đuôi -ing.",
    },
    {
        prompt: "The weather in Siberia in winter is ___ freezing!",
        options: ["very", "utterly", "quite", "a bit"],
        correct: 1,
        explanation:
            "Freezing là tính từ tuyệt đối (non-gradable) nên dùng với utterly, không dùng very/quite/a bit.",
    },
    {
        prompt:
            "___ employees attended the optional workshop on Friday afternoon. (Nghĩa: rất ít, hầu như không có)",
        options: ["A few", "A little", "Little", "Few"],
        correct: 3,
        explanation:
            "Employees là danh từ đếm được số nhiều; nghĩa rất ít, gần như không có dùng Few (không có a).",
    },
    {
        prompt: "Don't worry! My parents are very ___ to animals.",
        options: ["kindly", "kindness", "kind", "kinder"],
        correct: 2,
        explanation: "Cụm tính từ đi với giới từ: kind to (tử tế với ai).",
    },
    {
        prompt: "Are you worried ___ your upcoming final exams?",
        options: ["about", "of", "with", "for"],
        correct: 0,
        explanation: "Cụm cố định: worried about (lo lắng về).",
    },
    {
        prompt: "Her new apartment is similar ___ mine in terms of size and layout.",
        options: ["with", "to", "from", "as"],
        correct: 1,
        explanation: "Cụm cố định: similar to (tương tự với).",
    },
    {
        prompt: "A ___ sofa was placed in the corner of the office.",
        options: [
            "leather big black",
            "black leather big",
            "big black leather",
            "big leather black",
        ],
        correct: 2,
        explanation:
            "Trật tự OSASCOMP: Size (big) → Color (black) → Material (leather).",
    },
    {
        prompt:
            "I am completely ___ with this repetitive job; I want a new challenge.",
        options: ["boring", "bore", "boredom", "bored"],
        correct: 3,
        explanation:
            "Diễn tả cảm giác của con người (I) nên dùng -ed và đi với giới từ with: bored with.",
    },
    {
        prompt:
            "The ___ we leave for the airport, the ___ traffic we will encounter.",
        options: [
            "earlier / lesser",
            "earlier / less",
            "early / little",
            "earliest / least",
        ],
        correct: 1,
        explanation:
            "So sánh kép tương quan: The earlier..., the less... (càng đi sớm, càng ít kẹt xe).",
    },
    {
        prompt: "Da Lat is famous ___ its cool climate and beautiful flowers.",
        options: ["for", "with", "about", "of"],
        correct: 0,
        explanation: "Cụm cố định: famous for (nổi tiếng về).",
    },
    {
        prompt: "I think this is ___ movie I have ever seen in my entire life.",
        options: ["the worse", "worse", "the worst", "worst"],
        correct: 2,
        explanation:
            "So sánh nhất bất quy tắc của bad là the worst.",
    },

    // Dạng 2: Điền giới từ thích hợp sau tính từ
    {
        prompt: "She is really good ___ solving complex mathematical puzzles.",
        options: ["of", "with", "for", "at"],
        correct: 3,
        explanation: "Cụm cố định: good at (giỏi về).",
    },
    {
        prompt:
            "The train station was crowded ___ tourists during the holiday weekend.",
        options: ["at", "with", "to", "from"],
        correct: 1,
        explanation: "Cụm cố định: crowded with (đông đúc với).",
    },
    {
        prompt: "Are you interested ___ joining our photography club this semester?",
        options: ["in", "at", "on", "for"],
        correct: 0,
        explanation: "Cụm cố định: interested in (hứng thú với).",
    },
    {
        prompt: "He is allergic ___ peanuts, so he always checks food labels carefully.",
        options: ["with", "from", "to", "of"],
        correct: 2,
        explanation: "Cụm cố định: allergic to (dị ứng với).",
    },
    {
        prompt:
            "As a team leader, you are responsible ___ the success of this project.",
        options: ["to", "at", "with", "for"],
        correct: 3,
        explanation: "Cụm cố định: responsible for (chịu trách nhiệm về).",
    },
    {
        prompt:
            "My hometown is very different ___ what it used to be ten years ago.",
        options: ["with", "from", "of", "at"],
        correct: 1,
        explanation: "Cụm cố định: different from (khác với).",
    },
    {
        prompt: "I'm really excited ___ our upcoming trip to Japan next month!",
        options: ["about", "of", "from", "to"],
        correct: 0,
        explanation: "Cụm cố định: excited about (hào hứng về).",
    },
    {
        prompt:
            "They were deeply disappointed ___ the final result of the football match.",
        options: ["of", "to", "with", "from"],
        correct: 2,
        explanation:
            "Disappointed with (cũng gặp disappointed at/by/in) nghĩa là thất vọng về điều gì.",
    },

    // Dạng 3: Cho dạng đúng của tính từ (so sánh, -ed/-ing, từ loại)
    {
        prompt: "The journey took much ___ than we had expected.",
        options: ["long", "longer", "more long", "longest"],
        correct: 1,
        explanation: "Much ... than là so sánh hơn; tính từ ngắn long thành longer.",
    },
    {
        prompt: "The children were ___ about going to the amusement park.",
        options: ["exciting", "excite", "excitement", "excited"],
        correct: 3,
        explanation:
            "Cảm xúc của bọn trẻ (the children) nên dùng đuôi -ed: excited about.",
    },
    {
        prompt: "The weather is getting ___ as summer approaches.",
        options: [
            "hotter and hotter",
            "more and more hot",
            "hot and hot",
            "hoter and hoter",
        ],
        correct: 0,
        explanation:
            "So sánh kép tăng tiến với tính từ ngắn: adj-er and adj-er; hot gấp đôi phụ âm t thành hotter.",
    },
    {
        prompt: "That was the most ___ moment of my entire life!",
        options: ["embarrassed", "embarrass", "embarrassing", "embarrassment"],
        correct: 2,
        explanation:
            "Tính chất của khoảnh khắc (moment) gây ngượng ngùng nên dùng đuôi -ing.",
    },
    {
        prompt: "This exercise is ___ than the previous one.",
        options: ["more easy", "easier", "easyer", "easiest"],
        correct: 1,
        explanation:
            "Easy là tính từ ngắn tận cùng -y, đổi y thành i rồi thêm -er: easier.",
    },
    {
        prompt: "My brother runs as ___ as a professional athlete.",
        options: ["faster", "fastest", "more fast", "fast"],
        correct: 3,
        explanation: "So sánh bằng as + adj/adv nguyên mẫu + as: as fast as.",
    },
    {
        prompt: "The ___ you read, the ___ you become.",
        options: [
            "more / smarter",
            "most / smartest",
            "more / more smart",
            "much / smarter",
        ],
        correct: 0,
        explanation:
            "So sánh kép tương quan: The more..., the smarter... (cả hai vế đều là so sánh hơn).",
    },
    {
        prompt: "We need to keep the classroom ___ and tidy every day.",
        options: ["cleanly", "cleaning", "clean", "cleaned"],
        correct: 2,
        explanation:
            "Cấu trúc keep + O + Adj; clean song song với tính từ tidy.",
    },
    {
        prompt: "He looked ___ when I told him the unexpected news.",
        options: ["surprising", "surprised", "surprise", "surprisingly"],
        correct: 1,
        explanation:
            "Look là linking verb và diễn tả cảm giác của con người (he) nên dùng surprised.",
    },

    // Dạng 4: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She wore a French beautiful silk scarf to the charity gala last night.",
            "She wore a silk beautiful French scarf to the charity gala last night.",
            "She wore a beautiful silk French scarf to the charity gala last night.",
            "She wore a beautiful French silk scarf to the charity gala last night.",
        ],
        correct: 3,
        explanation:
            "Trật tự OSASCOMP: Opinion (beautiful) → Origin (French) → Material (silk).",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "After working for twelve hours without a break, I felt absolutely starving.",
            "After working for twelve hours without a break, I felt very starving.",
            "After working for twelve hours without a break, I felt quite starving.",
            "After working for twelve hours without a break, I felt fairly starving.",
        ],
        correct: 0,
        explanation:
            "Starving là tính từ tuyệt đối (non-gradable) nên dùng absolutely, không dùng very/quite/fairly.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "My sister lives in a two-bedrooms apartment near the city center.",
            "My sister lives in a two bedrooms apartment near the city center.",
            "My sister lives in a two-bedroom apartment near the city center.",
            "My sister lives in a two-bedroom's apartment near the city center.",
        ],
        correct: 2,
        explanation:
            "Trong tính từ ghép, danh từ đứng giữa luôn ở dạng số ít: two-bedroom apartment.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "That soup tastes wonderfully! Who cooked it?",
            "That soup tastes wonderful! Who cooked it?",
            "That soup tastes wonder! Who cooked it?",
            "That soup tastes wonderingly! Who cooked it?",
        ],
        correct: 1,
        explanation:
            "Sau linking verb taste phải dùng tính từ wonderful, không dùng trạng từ.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "I am really tiring of listening to his endless complaints every day.",
            "I am really tire of listening to his endless complaints every day.",
            "I am really tiredly of listening to his endless complaints every day.",
            "I am really tired of listening to his endless complaints every day.",
        ],
        correct: 3,
        explanation:
            "Cảm giác của con người (I) dùng đuôi -ed và cụm cố định tired of.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "This smartphone is cheaper than the one sold at the other store.",
            "This smartphone is more cheaper than the one sold at the other store.",
            "This smartphone is most cheaper than the one sold at the other store.",
            "This smartphone is more cheap than the one sold at the other store.",
        ],
        correct: 0,
        explanation:
            "Cheap là tính từ ngắn nên chỉ thêm -er (cheaper), không dùng thêm more.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The movie was so bored that half of the audience left halfway through.",
            "The movie was so bore that half of the audience left halfway through.",
            "The movie was so boring that half of the audience left halfway through.",
            "The movie was so boredom that half of the audience left halfway through.",
        ],
        correct: 2,
        explanation:
            "Miêu tả tính chất của bộ phim (the movie) nên dùng đuôi -ing: boring.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Japanese people are known for being politeness and respectful to guests.",
            "Japanese people are known for being polite and respectful to guests.",
            "Japanese people are known for being politely and respectful to guests.",
            "Japanese people are known for be polite and respectful to guests.",
        ],
        correct: 1,
        explanation:
            "Cấu trúc song song sau being cần tính từ polite tương ứng với tính từ respectful.",
    },
];

export const adjectivesTemplate: Template = {
    id: "default-adjectives",
    title: "Tính từ trong tiếng Anh (Adjectives)",
    description:
        "18 chủ điểm về tính từ: phân loại, vị trí, trật tự OSASCOMP, giới từ đi kèm, so sánh, -ed/-ing và gradable/non-gradable.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Tính từ trong tiếng Anh (Adjectives)</h1>
<h2>Phần 1: Phân loại tính từ</h2>
<h3>1. Các loại tính từ (Types of Adjectives)</h3>
<p>Tính từ (Adj) là từ loại dùng để miêu tả tính chất, đặc điểm, số lượng, trạng thái... của danh từ hoặc đại từ. Tiếng Anh có bảy nhóm tính từ chính: <strong>miêu tả</strong> (Descriptive), <strong>chỉ số lượng</strong> (Quantitative), <strong>chỉ định</strong> (Demonstrative), <strong>sở hữu</strong> (Possessive), <strong>nghi vấn</strong> (Interrogative), <strong>riêng</strong> (Proper) và <strong>ghép</strong> (Compound).</p>
<h3>2. Tính từ miêu tả (Descriptive Adjectives)</h3>
<p>Miêu tả đặc điểm, tính chất, hình dáng, kích thước, màu sắc, tính cách... của người, vật hoặc sự việc: <em>tall, short, intelligent, brave, round, wooden, red, noisy, ancient</em>. Ví dụ: <em>She lives in a spacious, modern apartment.</em></p>
<h3>3. Tính từ chỉ số lượng (Quantitative Adjectives)</h3>
<ul><li><strong>Đi với danh từ đếm được số nhiều:</strong> <em>many, (a) few, several, a number of, both</em>.</li><li><strong>Đi với danh từ không đếm được:</strong> <em>much, (a) little, a great deal of, an amount of</em>.</li><li><strong>Đi với cả hai loại:</strong> <em>some, any, a lot of, lots of, plenty of, enough, all, most, no</em>.</li></ul>
<p><strong>Lưu ý:</strong> <code>a few / a little</code> (có một ít, đủ dùng, nghĩa tích cực) khác với <code>few / little</code> (rất ít, gần như không có, nghĩa tiêu cực).</p>
<h3>4. Tính từ chỉ định (Demonstrative Adjectives)</h3>
<p>Dùng để chỉ rõ danh từ nào đang được nhắc đến, dựa trên khoảng cách gần/xa và số ít/số nhiều. Bắt buộc phải có danh từ theo sau (để phân biệt với đại từ chỉ định).</p>
<table><thead><tr><th></th><th>Gần người nói</th><th>Xa người nói</th></tr></thead><tbody><tr><td><strong>Số ít / Không đếm được</strong></td><td><strong>this</strong> (<em>this book</em>)</td><td><strong>that</strong> (<em>that car</em>)</td></tr><tr><td><strong>Số nhiều</strong></td><td><strong>these</strong> (<em>these books</em>)</td><td><strong>those</strong> (<em>those cars</em>)</td></tr></tbody></table>
<h3>5. Tính từ sở hữu (Possessive Adjectives)</h3>
<p>Chỉ sự sở hữu và luôn đứng trước danh từ: <code>Tính từ sở hữu + Danh từ</code>. Gồm: <em>my, your, his, her, its, our, their</em>.</p>
<p><strong>Lưu ý:</strong> phân biệt <em>its</em> (tính từ sở hữu: <em>The dog wagged its tail.</em>) với <em>it's</em> (<em>it is / it has</em>); và <em>their</em> (tính từ sở hữu) với <em>there / they're</em>.</p>
<h3>6. Tính từ nghi vấn (Interrogative Adjectives)</h3>
<p>Dùng để hỏi về danh từ đứng ngay sau nó:</p>
<ul><li><code>Which + N</code>: hỏi khi có sự lựa chọn giới hạn. <em>Which color do you prefer, red or blue?</em></li><li><code>What + N</code>: hỏi chung chung, không giới hạn. <em>What movie are we watching tonight?</em></li><li><code>Whose + N</code>: hỏi về sự sở hữu. <em>Whose umbrella is this?</em></li></ul>
<h3>7. Tính từ riêng (Proper Adjectives)</h3>
<p>Được hình thành từ danh từ riêng (tên quốc gia, khu vực, tôn giáo, nhân vật lịch sử...). <strong>Quy tắc vàng: luôn viết hoa chữ cái đầu tiên.</strong></p>
<ul><li><em>Vietnam → Vietnamese food</em></li><li><em>Japan → Japanese culture</em></li><li><em>America → American history</em></li><li><em>Shakespeare → Shakespearean plays</em></li><li><em>Buddhism → Buddhist temples</em></li></ul>
<h3>8. Tính từ ghép (Compound Adjectives)</h3>
<p>Gồm hai hay nhiều từ kết hợp lại, thường nối bằng dấu gạch nối khi đứng trước danh từ. Các cấu trúc phổ biến:</p>
<ol><li><code>Number + Singular Noun</code>: <em>a five-star hotel, a ten-year-old boy, a two-hour meeting</em>. Danh từ ở giữa luôn ở dạng <strong>số ít</strong>.</li><li><code>Adj / Adv + V-ing / V3-ed</code>: <em>a good-looking man, a well-known author, a fast-moving train, a hand-made bag</em>.</li><li><code>Noun + Adj / V-ing / V3-ed</code>: <em>a world-famous singer, a sugar-free drink, an English-speaking country</em>.</li><li><code>Adj + Noun-ed</code>: <em>a cold-hearted person, a left-handed student, a blue-eyed baby</em>.</li></ol>
<h2>Phần 2: Vị trí, trật tự và giới từ đi kèm</h2>
<h3>9. Vị trí của tính từ (Position of Adjectives)</h3>
<ol><li><strong>Đứng trước danh từ (attributive):</strong> <em>a beautiful garden, an expensive watch</em>.</li><li><strong>Đứng sau động từ liên kết (predicative):</strong> <em>She is happy. The soup tastes delicious.</em></li><li><strong>Đứng sau đại từ bất định</strong> <em>something, anything, nothing, someone, anyone...</em>: <em>I want to drink something cold. Is there anything interesting on TV?</em></li><li><strong>Cấu trúc <code>V + O + Adj</code></strong> với <em>make, keep, find, consider, leave, paint</em>: <em>The news made him sad. I find this book very useful.</em></li><li><strong>Đứng sau đơn vị đo lường:</strong> <em>two meters long, ten years old</em>.</li></ol>
<h3>10. Trật tự tính từ (Quy tắc OSASCOMP)</h3>
<p>Khi có nhiều tính từ cùng bổ nghĩa cho một danh từ, sắp xếp theo thứ tự:</p>
<table><thead><tr><th>Thứ tự</th><th>Nhóm</th><th>Ví dụ</th></tr></thead><tbody><tr><td>1</td><td><strong>O - Opinion</strong> (ý kiến, quan điểm)</td><td><em>beautiful, ugly, nice, wonderful, expensive</em></td></tr><tr><td>2</td><td><strong>S - Size</strong> (kích cỡ)</td><td><em>big, small, huge, tiny, long, short</em></td></tr><tr><td>3</td><td><strong>A - Age</strong> (độ tuổi, mới/cũ)</td><td><em>old, young, new, ancient, modern</em></td></tr><tr><td>4</td><td><strong>S - Shape</strong> (hình dáng)</td><td><em>round, square, oval, flat, triangular</em></td></tr><tr><td>5</td><td><strong>C - Color</strong> (màu sắc)</td><td><em>red, blue, black, white, golden</em></td></tr><tr><td>6</td><td><strong>O - Origin</strong> (nguồn gốc, xuất xứ)</td><td><em>Vietnamese, Japanese, French, Italian</em></td></tr><tr><td>7</td><td><strong>M - Material</strong> (chất liệu)</td><td><em>wooden, silk, cotton, plastic, leather, metal</em></td></tr><tr><td>8</td><td><strong>P - Purpose</strong> (mục đích, thường là V-ing)</td><td><em>sleeping (bag), running (shoes), dining (table)</em></td></tr></tbody></table>
<p><strong>Ví dụ:</strong> <em>a lovely (O) small (S) old (A) round (S) brown (C) French (O) wooden (M) dining (P) table.</em></p>
<h3>11. Tính từ sau động từ liên kết (Linking Verbs)</h3>
<p>Các linking verbs phổ biến: <em>be, become, get, grow, seem, appear, remain, stay, look, sound, smell, taste, feel</em>.</p>
<p><strong>Quy tắc:</strong> sau các động từ này dùng <strong>tính từ</strong> để bổ nghĩa cho chủ ngữ, <strong>không</strong> dùng trạng từ. Đúng: <em>You look tired today. That idea sounds great.</em> Sai: <em>You look tiredly today.</em></p>
<h3>12. Tính từ đi với giới từ (Adjectives + Prepositions)</h3>
<table><thead><tr><th>Giới từ</th><th>Tính từ thường gặp</th></tr></thead><tbody><tr><td><strong>of</strong></td><td><em>afraid of, proud of, fond of, tired of, jealous of, capable of, full of, aware of, ashamed of</em></td></tr><tr><td><strong>at</strong></td><td><em>good at, bad at, brilliant at, surprised at, amazed at, shocked at</em></td></tr><tr><td><strong>in</strong></td><td><em>interested in, disappointed in, rich in, successful in</em></td></tr><tr><td><strong>with</strong></td><td><em>bored with, pleased with, satisfied with, angry with (sb), crowded with, familiar with, popular with</em></td></tr><tr><td><strong>about</strong></td><td><em>excited about, worried about, curious about, enthusiastic about, angry about (sth), anxious about</em></td></tr><tr><td><strong>for</strong></td><td><em>famous for, responsible for, suitable for, ready for, grateful for, bad for, good for</em></td></tr><tr><td><strong>to</strong></td><td><em>similar to, married to, kind to, polite to, rude to, addicted to, allergic to, used to</em></td></tr><tr><td><strong>from</strong></td><td><em>different from, safe from, absent from, far from</em></td></tr></tbody></table>
<h2>Phần 3: So sánh với tính từ</h2>
<h3>13. So sánh hơn (Comparative)</h3>
<ul><li><strong>Tính từ ngắn</strong> (1 âm tiết, hoặc 2 âm tiết tận cùng là <em>-y, -er, -ow, -le, -et</em>): <code>S1 + be/V + adj-er + than + S2</code>. Ví dụ: <em>taller than, happier than, narrower than</em>.</li><li><strong>Tính từ dài</strong> (từ 2 âm tiết trở lên): <code>S1 + be/V + more + adj + than + S2</code>. Ví dụ: <em>more expensive than, more intelligent than</em>.</li><li><strong>Nhấn mạnh so sánh hơn:</strong> thêm <em>much / a lot / far / slightly / a bit</em> trước hình thức so sánh hơn: <em>much bigger, far more interesting</em>.</li></ul>
<h3>14. So sánh nhất (Superlative)</h3>
<ul><li><strong>Tính từ ngắn:</strong> <code>S + be + the + adj-est (+ in + nơi chốn/nhóm / of + số lượng)</code>: <em>the tallest, the easiest</em>.</li><li><strong>Tính từ dài:</strong> <code>S + be + the most + adj (+ in / of ...)</code>: <em>the most beautiful, the most important</em>.</li></ul>
<table><thead><tr><th>Tính từ gốc</th><th>So sánh hơn</th><th>So sánh nhất</th></tr></thead><tbody><tr><td><strong>good</strong></td><td>better</td><td>the best</td></tr><tr><td><strong>bad</strong></td><td>worse</td><td>the worst</td></tr><tr><td><strong>far</strong></td><td>farther / further</td><td>the farthest / the furthest</td></tr><tr><td><strong>little</strong></td><td>less</td><td>the least</td></tr><tr><td><strong>many / much</strong></td><td>more</td><td>the most</td></tr></tbody></table>
<h3>15. So sánh bằng (Equality Comparison)</h3>
<ul><li><strong>Khẳng định:</strong> <code>S1 + be + as + adj + as + S2</code>. Ví dụ: <em>She is as tall as her brother.</em></li><li><strong>Phủ định:</strong> <code>S1 + be + not + as / so + adj + as + S2</code>. Ví dụ: <em>This book is not as interesting as that one.</em></li><li><strong>So sánh bằng với danh từ:</strong> <code>as + many/much + N + as</code> hoặc <code>the same + (N) + as</code>.</li></ul>
<h3>16. So sánh kép (Double Comparatives)</h3>
<ol><li><strong>Càng ngày càng... (tăng tiến một đối tượng):</strong><ul><li>Tính từ ngắn: <code>adj-er and adj-er</code>. Ví dụ: <em>The weather is getting colder and colder.</em></li><li>Tính từ dài: <code>more and more + adj</code>. Ví dụ: <em>Life is becoming more and more expensive.</em></li></ul></li><li><strong>Càng... thì càng... (tương quan hai vế):</strong> <code>The + comparative + S + V, the + comparative + S + V</code>. Ví dụ: <em>The harder you study, the better your results will be. The more expensive the hotel is, the more comfortable it is.</em></li></ol>
<h2>Phần 4: Tính từ đặc biệt</h2>
<h3>17. Tính từ đuôi -ed / -ing (Participial Adjectives)</h3>
<table><thead><tr><th>Đuôi</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody><tr><td><code>-ing</code> (Present Participle)</td><td>Diễn tả <strong>bản chất, tính chất</strong> của sự vật, sự việc hoặc người gây ra cảm xúc.</td><td><em>This movie is boring.</em> (Bộ phim này nhàm chán.)</td></tr><tr><td><code>-ed</code> (Past Participle)</td><td>Diễn tả <strong>cảm xúc, cảm giác</strong> của con người (bị tác động bởi ai/cái gì).</td><td><em>I am bored with this movie.</em> (Tôi cảm thấy chán với bộ phim này.)</td></tr></tbody></table>
<p>Các cặp phổ biến: <em>interesting/interested, exciting/excited, tiring/tired, amazing/amazed, confusing/confused, frightening/frightened, disappointing/disappointed</em>.</p>
<h3>18. Tính từ có thể và không thể chia mức độ (Gradable / Non-gradable)</h3>
<table><thead><tr><th>Loại</th><th>Đặc điểm và ví dụ</th><th>Trạng từ đi kèm</th></tr></thead><tbody><tr><td><strong>Gradable</strong></td><td>Miêu tả tính chất theo thang đo từ thấp đến cao: <em>cold, hot, big, small, good, bad, tired, hungry, angry</em>.</td><td><em>very, quite, rather, extremely, fairly, a bit, really</em></td></tr><tr><td><strong>Non-gradable / Extreme</strong></td><td>Bản thân đã mang nghĩa cực đại hoặc tuyệt đối: <em>freezing (rất lạnh), boiling (rất nóng), huge/enormous (khổng lồ), tiny (tí hon), exhausted (kiệt sức), starving (rất đói), furious (rất tức giận), dead, unique, perfect</em>.</td><td><em>absolutely, completely, totally, utterly, really</em></td></tr></tbody></table>
<p><strong>Lưu ý:</strong> không dùng <em>very</em> với tính từ tuyệt đối. Đúng: <em>absolutely freezing</em>. Sai: <em>very freezing</em>.</p>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
