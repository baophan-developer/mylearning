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
            id: `prepositions-of-direction-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `prepositions-of-direction-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định hướng di chuyển (đến, đi vào, đi ra, lên, xuống, xuyên qua, băng qua, dọc theo...) và loại không gian (3 chiều hay bề mặt 2 chiều) để chọn giới từ.",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `prepositions-of-direction-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "My brother usually walks ___ school because it is only ten minutes from our house.",
        options: ["into", "past", "to", "onto"],
        correct: 2,
        explanation: "Chỉ đích đến nên dùng to: walk to school.",
    },
    {
        prompt: "The little boy jumped ___ the swimming pool with a big splash!",
        options: ["into", "onto", "on", "from"],
        correct: 0,
        explanation:
            "Chuyển động từ bên ngoài vào bên trong nước nên dùng into: jumped into the swimming pool.",
    },
    {
        prompt: "The cat leaped gracefully ___ the top of the bookshelf.",
        options: ["into", "through", "out of", "onto"],
        correct: 3,
        explanation: "Chuyển động nhảy lên trên bề mặt kệ sách nên dùng onto.",
    },
    {
        prompt: "This direct flight goes ___ Ho Chi Minh City ___ Tokyo in about six hours.",
        options: ["to / from", "from / to", "into / out of", "past / toward"],
        correct: 1,
        explanation:
            "Cặp giới từ chỉ điểm xuất phát và đích đến: from Ho Chi Minh City to Tokyo.",
    },
    {
        prompt: "We drove ___ a dark tunnel under the mountain for nearly ten minutes.",
        options: ["across", "along", "through", "onto"],
        correct: 2,
        explanation: "Không gian 3 chiều có vật bao quanh (đường hầm) nên dùng through.",
    },
    {
        prompt: "Children should always use the zebra crossing when walking ___ the busy street.",
        options: ["across", "through", "into", "out of"],
        correct: 0,
        explanation: "Băng qua bề mặt 2 chiều như con đường nên dùng across.",
    },
    {
        prompt: "Every evening, my grandparents like to take a slow walk ___ the riverbank.",
        options: ["through", "into", "onto", "along"],
        correct: 3,
        explanation: "Đi dọc theo bờ sông (một vật dài) nên dùng along.",
    },
    {
        prompt: "Look! That big dog is running straight ___ us. Is it friendly?",
        options: ["away from", "towards", "out of", "past"],
        correct: 1,
        explanation:
            "Chạy theo hướng về phía chúng tôi (chưa chắc đã đến nơi) nên dùng towards.",
    },
    {
        prompt: "Go ___ the post office and the hospital is right on your left.",
        options: ["into", "onto", "past", "out of"],
        correct: 2,
        explanation:
            "Đi ngang qua bưu điện rồi tiếp tục đi tiếp (không dừng lại) nên dùng past.",
    },
    {
        prompt: "The tourists spent the whole afternoon walking ___ the historic city center.",
        options: ["around", "into", "onto", "down"],
        correct: 0,
        explanation: "Đi khắp nơi trong một khu vực, đi vòng quanh nên dùng around.",
    },
    {
        prompt: "The elevator is broken today, so we have to walk ___ the stairs to the 5th floor.",
        options: ["down", "across", "through", "up"],
        correct: 3,
        explanation: "Chuyển động từ thấp lên cao nên dùng up: walk up the stairs.",
    },
    {
        prompt: "He slipped and rolled ___ the grassy hill, laughing loudly.",
        options: ["up", "down", "into", "toward"],
        correct: 1,
        explanation:
            "Chuyển động từ cao xuống thấp nên dùng down: rolled down the grassy hill.",
    },
    {
        prompt: "She reached into her pocket and pulled her smartphone ___ her jeans.",
        options: ["into", "onto", "out of", "away from"],
        correct: 2,
        explanation: "Chuyển động từ bên trong ra bên ngoài vật chứa nên dùng out of.",
    },
    {
        prompt: "Keep the children ___ the hot stove while I am cooking dinner.",
        options: ["away from", "towards", "into", "along"],
        correct: 0,
        explanation: "Giữ trẻ đi xa dần, tránh xa bếp nóng nên dùng away from.",
    },
    {
        prompt: "The burglar climbed ___ the open kitchen window to get inside the house.",
        options: ["across", "along", "past", "through"],
        correct: 3,
        explanation:
            "Chui xuyên qua khung cửa sổ đang mở (không gian 3 chiều) nên dùng through.",
    },
    {
        prompt: "The athlete ran ___ the track three times to warm up before the race.",
        options: ["out of", "around", "into", "up"],
        correct: 1,
        explanation: "Chạy theo hình vòng tròn quanh đường đua nên dùng around.",
    },
    {
        prompt: "Wait for me! I'm coming ___ the house right now.",
        options: ["onto", "across", "out of", "past"],
        correct: 2,
        explanation: "Đang đi từ bên trong nhà ra bên ngoài nên dùng out of.",
    },
    {
        prompt: "We sailed ___ the Atlantic Ocean from Europe to North America.",
        options: ["across", "through", "along", "past"],
        correct: 0,
        explanation: "Vượt qua một khu vực rộng mở như đại dương nên dùng across.",
    },
    {
        prompt: "Don't walk ___ me when I'm talking to you; please stop and listen!",
        options: ["into", "toward", "onto", "away from"],
        correct: 3,
        explanation: "Đừng đi xa dần khỏi tôi khi tôi đang nói: away from.",
    },
    {
        prompt: "The firefighters helped the family climb ___ the ladder from the second-floor window.",
        options: ["through", "down", "along", "across"],
        correct: 1,
        explanation: "Trèo thang từ cửa sổ tầng hai xuống mặt đất nên dùng down.",
    },
    {
        prompt: "The ball bounced ___ the fence and landed in the neighbor's garden.",
        options: ["into", "through", "across", "along"],
        correct: 2,
        explanation: "Nảy băng qua hàng rào từ bên này sang bên kia nên dùng across.",
    },
    {
        prompt: "He walked ___ the stage nervously to receive his graduation diploma.",
        options: ["onto", "into", "through", "out of"],
        correct: 0,
        explanation: "Bước lên trên bề mặt sân khấu nên dùng onto.",
    },
    {
        prompt: "As soon as the rain started, everyone ran ___ the shopping mall to stay dry.",
        options: ["out of", "away from", "past", "into"],
        correct: 3,
        explanation:
            "Chạy từ bên ngoài vào trong trung tâm thương mại để trú mưa nên dùng into.",
    },
    {
        prompt: "A cool breeze blew ___ the valley, making the hot afternoon much more pleasant.",
        options: ["onto", "through", "away from", "to"],
        correct: 1,
        explanation:
            "Gió thổi xuyên qua thung lũng (không gian 3 chiều) nên dùng through.",
    },
    {
        prompt: "They hiked ___ the steep trail for three hours until they reached the summit.",
        options: ["down", "out of", "up", "away from"],
        correct: 2,
        explanation: "Leo ngược dốc từ thấp lên đỉnh núi nên dùng up.",
    },

    // Dạng 2: Điền giới từ thích hợp
    {
        prompt: "We flew ___ Hanoi to Bangkok last Friday morning.",
        options: ["to", "from", "into", "past"],
        correct: 1,
        explanation: "Chỉ điểm xuất phát, đi cùng to: from Hanoi to Bangkok.",
    },
    {
        prompt: "The frightened rabbit ran ___ the fox as fast as it could.",
        options: ["towards", "into", "onto", "away from"],
        correct: 3,
        explanation: "Con thỏ sợ hãi chạy xa dần khỏi con cáo nên dùng away from.",
    },
    {
        prompt: "Please pour the hot tea carefully ___ the teapot.",
        options: ["into", "onto", "across", "past"],
        correct: 0,
        explanation:
            "Chuyển động từ ngoài vào bên trong vật chứa nên dùng into: pour into the teapot.",
    },
    {
        prompt: "After the movie ended, hundreds of people poured ___ the cinema.",
        options: ["into", "onto", "out of", "along"],
        correct: 2,
        explanation: "Phim đã kết thúc nên mọi người ùa ra khỏi rạp: out of the cinema.",
    },
    {
        prompt: "She looked ___ the telescope and saw the craters on the moon.",
        options: ["across", "through", "along", "around"],
        correct: 1,
        explanation: "Nhìn xuyên qua ống kính thiên văn nên dùng through.",
    },
    {
        prompt: "The kids cycled ___ the narrow path beside the rice fields.",
        options: ["into", "out of", "across", "along"],
        correct: 3,
        explanation: "Đi dọc theo một con đường nhỏ (vật dài) nên dùng along.",
    },
    {
        prompt: "He stepped ___ the wet paint without noticing it!",
        options: ["onto", "along", "away from", "out of"],
        correct: 0,
        explanation: "Chuyển động bước lên trên bề mặt (vết sơn) nên dùng onto.",
    },
    {
        prompt: "Don't run ___ the pool deck; it's very slippery.",
        options: ["into", "from", "around", "out of"],
        correct: 2,
        explanation: "Chạy lung tung, đi khắp nơi trong một khu vực nên dùng around.",
    },
    {
        prompt: "The river flows ___ the mountains to the sea.",
        options: ["into", "down", "onto", "out of"],
        correct: 1,
        explanation: "Dòng sông chảy từ cao xuống thấp nên dùng down.",
    },
    {
        prompt: "I saw Sarah walking ___ the library with a stack of books in her arms.",
        options: ["through", "onto", "down", "towards"],
        correct: 3,
        explanation: "Đang đi theo hướng về phía thư viện nên dùng towards (hoặc to).",
    },
    {
        prompt: "Can you help me carry this heavy box ___ the stairs to the attic?",
        options: ["up", "into", "across", "along"],
        correct: 0,
        explanation: "Bê hộp từ thấp lên gác mái nên dùng up the stairs.",
    },
    {
        prompt: "The bus drove ___ our stop without stopping because it was completely full.",
        options: ["into", "onto", "past", "through"],
        correct: 2,
        explanation: "Đi ngang qua trạm rồi tiếp tục đi, không dừng lại nên dùng past.",
    },

    // Dạng 3: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "We are going home right after the English class finishes.",
            "We are going to home right after the English class finishes.",
            "We are going into home right after the English class finishes.",
            "We are going onto home right after the English class finishes.",
        ],
        correct: 0,
        explanation:
            "Không dùng to trước home sau động từ chuyển động: go home, come home.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The hiker walked across the dense forest for five hours without a map.",
            "The hiker walked through the dense forest for five hours without a map.",
            "The hiker walked onto the dense forest for five hours without a map.",
            "The hiker walked up the dense forest for five hours without a map.",
        ],
        correct: 1,
        explanation:
            "Khu rừng rậm là không gian 3 chiều có vật bao quanh nên dùng through, không dùng across.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She jumped in the horse and rode quickly across the field.",
            "She jumped into the horse and rode quickly across the field.",
            "She jumped onto the horse and rode quickly across the field.",
            "She jumped through the horse and rode quickly across the field.",
        ],
        correct: 2,
        explanation: "Nhảy lên lưng ngựa là chuyển động lên trên bề mặt nên dùng onto.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Please take the dirty dishes away the table and put them in the sink.",
            "Please take the dirty dishes away to the table and put them in the sink.",
            "Please take the dirty dishes away of the table and put them in the sink.",
            "Please take the dirty dishes away from the table and put them in the sink.",
        ],
        correct: 3,
        explanation: "Cụm giới từ đầy đủ đi trước danh từ là away from.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "He walked across the bridge to get to the other side of the river.",
            "He walked into the bridge to get to the other side of the river.",
            "He walked out of the bridge to get to the other side of the river.",
            "He walked up the bridge to get to the other side of the river.",
        ],
        correct: 0,
        explanation: "Đi sang bờ bên kia qua cây cầu (bề mặt 2 chiều) nên dùng across.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The thieves broke the glass and climbed out the building before the police arrived.",
            "The thieves broke the glass and climbed out of the building before the police arrived.",
            "The thieves broke the glass and climbed out to the building before the police arrived.",
            "The thieves broke the glass and climbed out at the building before the police arrived.",
        ],
        correct: 1,
        explanation: "Cụm giới từ đầy đủ đi kèm danh từ là out of: out of the building.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "I waved at my friend as she walked over my desk, but she didn't see me.",
            "I waved at my friend as she walked onto my desk, but she didn't see me.",
            "I waved at my friend as she walked past my desk, but she didn't see me.",
            "I waved at my friend as she walked up my desk, but she didn't see me.",
        ],
        correct: 2,
        explanation: "Đi ngang qua bàn làm việc rồi đi tiếp nên dùng past.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The ball rolled on the box and disappeared inside it.",
            "The ball rolled onto the box and disappeared inside it.",
            "The ball rolled along the box and disappeared inside it.",
            "The ball rolled into the box and disappeared inside it.",
        ],
        correct: 3,
        explanation: "Quả bóng lăn vào bên trong hộp (biến mất bên trong) nên dùng into.",
    },
];

export const prepositionsOfDirectionTemplate: Template = {
    id: "default-prepositions-of-direction-and-movement",
    title: "Giới từ chỉ phương hướng và chuyển động (Prepositions of Direction and Movement)",
    description:
        "14 giới từ chỉ phương hướng và chuyển động: to, into, onto, from, through, across, along, towards, past, around, up, down, out of và away from.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Giới từ chỉ phương hướng và chuyển động (Prepositions of Direction and Movement)</h1>
<h2>Phần 1: Điểm đến, đi vào, đi lên và điểm xuất phát</h2>
<h3>1. TO (đến, tới đích)</h3>
<ul><li><strong>Nghĩa:</strong> diễn tả chuyển động hướng tới một địa điểm hoặc đích đến cụ thể.</li><li><strong>Cấu trúc:</strong> <code>go / come / drive / fly / walk / travel + to + địa điểm</code>.</li><li><strong>Ví dụ:</strong> <em>We are going to Da Nang next weekend. She walks to school every morning.</em></li><li><strong>Lưu ý:</strong> không dùng <em>to</em> trước <em>home</em>: <em>go home, come home</em>.</li></ul>
<h3>2. INTO (vào bên trong)</h3>
<p>Diễn tả chuyển động từ <strong>bên ngoài đi vào bên trong</strong> một không gian kín, vật chứa hoặc môi trường nào đó. Ví dụ: <em>He walked into the room and closed the door. The frog jumped into the pond.</em></p>
<p><strong>Phân biệt IN và INTO:</strong> <em>in</em> chỉ trạng thái tĩnh ở trong (<em>She is in the room</em>); <em>into</em> chỉ sự di chuyển vào trong (<em>She walked into the room</em>).</p>
<h3>3. ONTO (lên trên bề mặt)</h3>
<p>Diễn tả chuyển động đi <strong>lên trên bề mặt</strong> của một vật nào đó. Ví dụ: <em>The cat jumped onto the kitchen counter. Please load the boxes onto the truck.</em></p>
<p><strong>Phân biệt ON và ONTO:</strong> <em>on</em> chỉ vị trí tĩnh trên bề mặt (<em>The cat is on the table</em>); <em>onto</em> chỉ hành động di chuyển lên bề mặt (<em>The cat jumped onto the table</em>).</p>
<h3>4. FROM (từ, xuất phát từ)</h3>
<p>Chỉ <strong>điểm xuất phát</strong> hoặc nguồn gốc của một chuyển động (thường đi kèm với <em>to</em>). Ví dụ: <em>This train travels from Hanoi to Ho Chi Minh City. I just got back from the supermarket.</em></p>
<h2>Phần 2: Lộ trình di chuyển</h2>
<h3>5. THROUGH (xuyên qua)</h3>
<p>Diễn tả chuyển động đi từ đầu này sang đầu kia <strong>bên trong một không gian 3 chiều</strong> (rừng rậm, đường hầm, đám đông, cửa sổ, tòa nhà...). Ví dụ: <em>The train passed through a long tunnel. Sunlight streamed through the window.</em></p>
<h3>6. ACROSS (băng qua, vượt qua)</h3>
<p>Diễn tả chuyển động đi từ bên này sang bên kia trên một <strong>bề mặt phẳng 2 chiều</strong> hoặc khu vực rộng mở (đường phố, dòng sông, cây cầu, cánh đồng, sa mạc...). Ví dụ: <em>Look both ways before walking across the street. They swam across the river.</em></p>
<table><thead><tr><th>Phân biệt</th><th>Không gian</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>THROUGH</strong></td><td>Không gian <strong>3 chiều</strong>, có vật bao quanh</td><td><em>through the forest, through the tunnel</em></td></tr><tr><td><strong>ACROSS</strong></td><td>Bề mặt <strong>2 chiều</strong></td><td><em>across the road, across the bridge, across the field</em></td></tr></tbody></table>
<h3>7. ALONG (dọc theo)</h3>
<p>Diễn tả chuyển động đi <strong>dọc theo</strong> một đường thẳng, ranh giới hoặc vật dài (con đường, bờ biển, dòng sông, hành lang...). Ví dụ: <em>We walked along the beach at sunset. Drive along this street for two kilometers.</em></p>
<h3>8. TOWARD(S) (hướng về phía)</h3>
<p>Diễn tả chuyển động <strong>theo hướng</strong> của một người/vật nào đó (chưa chắc đã đến hẳn đích đó). <em>Toward</em> phổ biến ở Anh-Mỹ, <em>towards</em> phổ biến ở Anh-Anh. Ví dụ: <em>She walked towards the exit. The dog ran toward its owner happily.</em></p>
<h3>9. PAST (đi ngang qua)</h3>
<p>Diễn tả chuyển động đi từ phía này <strong>ngang qua</strong> một người/vật/địa điểm rồi tiếp tục đi về phía trước (không dừng lại). Ví dụ: <em>Walk past the bank and turn left. He drove past me without saying hello.</em></p>
<h2>Phần 3: Vòng quanh, lên xuống và rời xa</h2>
<h3>10. AROUND (xung quanh, vòng quanh)</h3>
<p>Diễn tả chuyển động đi <strong>theo hình vòng tròn</strong>, đi vòng qua một chướng ngại vật, hoặc đi khắp nơi trong một khu vực. Ví dụ: <em>The Earth orbits around the Sun. We walked around the old town for hours.</em></p>
<h3>11. UP (lên, hướng lên trên)</h3>
<p>Diễn tả chuyển động đi từ <strong>thấp lên cao</strong>. Ví dụ: <em>He ran up the stairs two at a time. The hiker climbed up the steep mountain.</em></p>
<h3>12. DOWN (xuống, hướng xuống dưới)</h3>
<p>Diễn tả chuyển động đi từ <strong>cao xuống thấp</strong> (trái nghĩa với <em>up</em>). Ví dụ: <em>Be careful walking down those icy steps! Tears rolled down her cheeks.</em></p>
<h3>13. OUT OF (ra khỏi)</h3>
<p>Diễn tả chuyển động từ <strong>bên trong đi ra bên ngoài</strong> một không gian kín hoặc vật chứa (trái nghĩa với <em>into</em>). Ví dụ: <em>She took her keys out of her handbag. Everyone rushed out of the building during the fire drill.</em></p>
<h3>14. AWAY FROM (rời xa khỏi)</h3>
<p>Diễn tả chuyển động <strong>đi xa dần</strong> khỏi một người, vật hoặc địa điểm. Ví dụ: <em>Please stay away from the edge of the cliff. The bird flew away from the noisy crowd.</em></p>
<h3>Bảng tổng hợp các cặp đối lập</h3>
<table><thead><tr><th>Hướng</th><th>Giới từ</th><th>Hướng ngược lại</th><th>Giới từ</th></tr></thead><tbody><tr><td>Đi vào trong</td><td><em>into</em></td><td>Đi ra ngoài</td><td><em>out of</em></td></tr><tr><td>Đi lên cao</td><td><em>up</em></td><td>Đi xuống thấp</td><td><em>down</em></td></tr><tr><td>Điểm đến</td><td><em>to</em></td><td>Điểm xuất phát</td><td><em>from</em></td></tr><tr><td>Hướng về phía</td><td><em>toward(s)</em></td><td>Rời xa khỏi</td><td><em>away from</em></td></tr></tbody></table>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
