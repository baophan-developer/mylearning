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
            id: `prepositions-of-place-q${number}`,
            type: "multiple-choice",
            prompt: spec.prompt,
            points: 1,
            hints: [
                {
                    id: `prepositions-of-place-h${number}`,
                    kind: "grammar",
                    content:
                        "Xác định vị trí tương đối của hai đối tượng (tiếp xúc hay không, phía trên hay phía dưới, ở giữa hay bên cạnh) và loại địa điểm (điểm, bề mặt hay không gian kín).",
                },
            ],
            explanation: spec.explanation,
            options: spec.options.map((text, optionIndex) => ({
                id: `prepositions-of-place-q${number}-o${optionIndex + 1}`,
                text,
                correct: optionIndex === spec.correct,
            })),
        };
    });
}

const questionSpecs: QuestionSpec[] = [
    // Dạng 1: Chọn đáp án đúng nhất
    {
        prompt: "My keys are lying ___ the kitchen table right next to the fruit bowl.",
        options: ["in", "at", "on", "into"],
        correct: 2,
        explanation:
            "Tiếp xúc trực tiếp với bề mặt bàn nên dùng on: on the kitchen table.",
    },
    {
        prompt: "She lives ___ 45 Nguyen Trai Street in District 1.",
        options: ["at", "in", "on", "near"],
        correct: 0,
        explanation: "Địa chỉ cụ thể có kèm số nhà dùng at: at 45 Nguyen Trai Street.",
    },
    {
        prompt: "There is a beautiful chandelier hanging directly ___ the dining table.",
        options: ["on", "between", "among", "over"],
        correct: 3,
        explanation:
            "Treo thẳng đứng ngay phía trên bàn ăn nên dùng over: over the dining table.",
    },
    {
        prompt: "The temperature in Sapa fell ___ five degrees Celsius last night.",
        options: ["among", "below", "behind", "outside"],
        correct: 1,
        explanation:
            "Below dùng cho mức nhiệt độ, chỉ số thấp hơn một mốc cụ thể: below five degrees.",
    },
    {
        prompt: "I couldn't see the movie clearly because a very tall man was sitting ___ me.",
        options: ["in front of", "behind", "beside", "between"],
        correct: 0,
        explanation:
            "Người cao ngồi phía trước che khuất tầm nhìn nên dùng in front of me.",
    },
    {
        prompt: "The small café is located ___ the bookstore and the flower shop.",
        options: ["among", "inside", "between", "over"],
        correct: 2,
        explanation:
            "Ở giữa hai đối tượng được nêu rõ (the bookstore and the flower shop) nên dùng between.",
    },
    {
        prompt: "He found his lost watch hidden ___ a pile of old magazines under the bed.",
        options: ["between", "above", "on", "among"],
        correct: 3,
        explanation:
            "Ở giữa một đống nhiều đồ vật không liệt kê tách biệt (a pile of old magazines) nên dùng among.",
    },
    {
        prompt: "There is a cute black cat sleeping peacefully ___ the wooden chair.",
        options: ["among", "under", "above", "over"],
        correct: 1,
        explanation: "Ở ngay bên dưới, bị chiếc ghế che phủ phía trên nên dùng under.",
    },
    {
        prompt: "Wait for me ___ the bus stop; I'll be there in five minutes!",
        options: ["in", "on", "at", "beside"],
        correct: 2,
        explanation:
            "Điểm hẹn cụ thể xem như một điểm trên bản đồ dùng at: at the bus stop.",
    },
    {
        prompt: "Please stay ___ the house until the thunderstorm passes.",
        options: ["inside", "outside", "behind", "above"],
        correct: 0,
        explanation: "Ở bên trong nhà để tránh giông bão nên dùng inside the house.",
    },
    {
        prompt: "My apartment is ___ the 10th floor, so the view is amazing.",
        options: ["in", "at", "over", "on"],
        correct: 3,
        explanation: "Tầng của tòa nhà dùng on: on the 10th floor.",
    },
    {
        prompt: "They built a modern suspension bridge ___ the wide river.",
        options: ["among", "over", "under", "between"],
        correct: 1,
        explanation: "Cây cầu bắc ngang qua dòng sông từ bên này sang bên kia dùng over.",
    },
    {
        prompt: "You should write your full name and class ___ the line at the top of the page.",
        options: ["among", "between", "above", "behind"],
        correct: 2,
        explanation:
            "Above chỉ vị trí cao hơn một đường chuẩn (the line), không tiếp xúc.",
    },
    {
        prompt: "Are there any good seafood restaurants ___ your hotel?",
        options: ["near", "next", "in front", "between"],
        correct: 0,
        explanation:
            "Near nghĩa là gần khách sạn, không cần sát cạnh; next thiếu to và in front thiếu of.",
    },
    {
        prompt: "In the class photo, Tom is standing right ___ his best friend, Mark.",
        options: ["between", "among", "over", "next to"],
        correct: 3,
        explanation: "Đứng ngay sát cạnh, không có vật nào chen giữa: next to.",
    },
    {
        prompt: "She loves reading books while sitting ___ the fireplace on cold evenings.",
        options: ["besides", "beside", "among", "between"],
        correct: 1,
        explanation:
            "Beside nghĩa là bên cạnh (giới từ vị trí); besides nghĩa là ngoài ra.",
    },
    {
        prompt: "Many tourists like taking photos ___ the famous Eiffel Tower in Paris.",
        options: ["in", "on", "in front of", "among"],
        correct: 2,
        explanation: "Chụp ảnh ở phía trước tháp Eiffel nên dùng in front of.",
    },
    {
        prompt: "Don't forget to hang the new calendar ___ the wall near your desk.",
        options: ["on", "in", "at", "over"],
        correct: 0,
        explanation: "Treo trên bề mặt tường dùng on: on the wall.",
    },
    {
        prompt: "I left my sunglasses ___ my car yesterday evening.",
        options: ["on", "at", "over", "in"],
        correct: 3,
        explanation: "Không gian kín nhỏ như xe ô tô con dùng in: in my car.",
    },
    {
        prompt: "The helicopter hovered ___ the crowd during the outdoor festival.",
        options: ["on", "above", "under", "beside"],
        correct: 1,
        explanation: "Lơ lửng ở phía trên đám đông, không tiếp xúc: above.",
    },
    {
        prompt: "The kids are playing happily ___ in the backyard; let's go check on them.",
        options: ["inside", "below", "outside", "among"],
        correct: 2,
        explanation: "Chơi ở bên ngoài, ngoài sân sau nên dùng outside.",
    },
    {
        prompt: "He hid the birthday present ___ the sofa so his sister wouldn't see it.",
        options: ["behind", "above", "over", "in front of"],
        correct: 0,
        explanation: "Giấu ở phía sau ghế sofa để chị gái không nhìn thấy: behind.",
    },
    {
        prompt: "We met several old friends ___ the guests at the wedding reception.",
        options: ["between", "beside", "next to", "among"],
        correct: 3,
        explanation:
            "Ở giữa nhóm khách mời đông, không liệt kê tách biệt nên dùng among.",
    },
    {
        prompt: "Turn left ___ the corner and you will see the post office.",
        options: ["in", "at", "on", "under"],
        correct: 1,
        explanation:
            "Điểm giao cắt, góc đường được xem như một điểm nên dùng at: at the corner.",
    },
    {
        prompt: "Put a warm jacket on! It's freezing ___ today.",
        options: ["inside", "between", "outside", "under"],
        correct: 2,
        explanation: "Bên ngoài trời rất lạnh nên dùng outside.",
    },

    // Dạng 2: Điền giới từ thích hợp
    {
        prompt: "There are a lot of stars shining brightly ___ the sky tonight.",
        options: ["on", "in", "at", "by"],
        correct: 1,
        explanation: "Không gian rộng lớn như bầu trời dùng in: in the sky.",
    },
    {
        prompt: "The hospital is ___ the school, so you can walk there in less than a minute.",
        options: ["next to", "between", "among", "over"],
        correct: 0,
        explanation: "Ở ngay sát cạnh, đi bộ chưa tới một phút nên dùng next to.",
    },
    {
        prompt: "Don't leave your muddy shoes ___ the house; put them on the rack by the door.",
        options: ["behind", "over", "inside", "between"],
        correct: 2,
        explanation: "Inside nhấn mạnh việc nằm lọt hẳn vào bên trong ngôi nhà.",
    },
    {
        prompt: "Sarah sat ___ her mother and her father during the flight.",
        options: ["among", "behind", "over", "between"],
        correct: 3,
        explanation: "Ở giữa hai người (her mother and her father) nên dùng between.",
    },
    {
        prompt: "Please sign your signature ___ the dotted line at the bottom of the contract.",
        options: ["among", "below", "between", "behind"],
        correct: 1,
        explanation: "Below chỉ vị trí thấp hơn một đường chuẩn (the dotted line).",
    },
    {
        prompt: "The kids put a colorful tent ___ the big oak tree for shade.",
        options: ["under", "above", "between", "among"],
        correct: 0,
        explanation:
            "Ở ngay bên dưới tán cây, được cây che phủ phía trên nên dùng under.",
    },
    {
        prompt: "I saw my cousin waving at me while standing ___ the big crowd of fans.",
        options: ["between", "above", "among", "beside"],
        correct: 2,
        explanation: "Ở giữa một đám đông từ ba người trở lên nên dùng among.",
    },
    {
        prompt: "Look at the photo ___ page 15 of your English textbook.",
        options: ["in", "at", "by", "on"],
        correct: 3,
        explanation: "Bề mặt trang sách dùng on: on page 15.",
    },
    {
        prompt: "My grandparents live in a peaceful village ___ the countryside.",
        options: ["on", "in", "at", "by"],
        correct: 1,
        explanation: "Khu vực rộng dùng in: in the countryside.",
    },
    {
        prompt: "He pulled the blanket ___ his shoulders because the room was cold.",
        options: ["over", "under", "between", "behind"],
        correct: 0,
        explanation: "Kéo chăn phủ lên vai nên dùng over.",
    },
    {
        prompt: "The thief ran away and hid ___ a large brick wall.",
        options: ["above", "among", "behind", "between"],
        correct: 2,
        explanation: "Trốn ở phía sau bức tường nên dùng behind.",
    },
    {
        prompt: "At the airport, passengers must keep their luggage with them ___ all times.",
        options: ["in", "on", "by", "at"],
        correct: 3,
        explanation: "Cụm cố định: at all times (mọi lúc).",
    },

    // Dạng 3: Tìm và sửa lỗi sai (chọn câu đúng)
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "My sister works on the third floor of that glass office building.",
            "My sister works in the third floor of that glass office building.",
            "My sister works at the third floor of that glass office building.",
            "My sister works over the third floor of that glass office building.",
        ],
        correct: 0,
        explanation: "Tầng nhà dùng on: on the third floor.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "The bakery is among the coffee shop and the convenience store.",
            "The bakery is between the coffee shop and the convenience store.",
            "The bakery is over the coffee shop and the convenience store.",
            "The bakery is under the coffee shop and the convenience store.",
        ],
        correct: 1,
        explanation:
            "Có hai đối tượng nối bằng and nên phải dùng between, không dùng among.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "There is a big mirror hanging under the bathroom sink.",
            "There is a big mirror hanging among the bathroom sink.",
            "There is a big mirror hanging above the bathroom sink.",
            "There is a big mirror hanging between the bathroom sink.",
        ],
        correct: 2,
        explanation: "Gương treo ở phía trên bồn rửa mặt nên dùng above.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "Please stand in front the camera so I can take a clear photo of you.",
            "Please stand front of the camera so I can take a clear photo of you.",
            "Please stand in the front the camera so I can take a clear photo of you.",
            "Please stand in front of the camera so I can take a clear photo of you.",
        ],
        correct: 3,
        explanation: "Cụm giới từ đầy đủ là in front of.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "We parked our bicycles next to the entrance of the supermarket.",
            "We parked our bicycles next the entrance of the supermarket.",
            "We parked our bicycles next of the entrance of the supermarket.",
            "We parked our bicycles next at the entrance of the supermarket.",
        ],
        correct: 0,
        explanation: "Cụm giới từ đầy đủ là next to.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "In winter, the temperature often drops above zero degrees in the mountains.",
            "In winter, the temperature often drops below zero degrees in the mountains.",
            "In winter, the temperature often drops between zero degrees in the mountains.",
            "In winter, the temperature often drops among zero degrees in the mountains.",
        ],
        correct: 1,
        explanation: "Nhiệt độ thấp hơn mốc 0 độ dùng below zero.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "She is sitting besides the window and reading her favorite novel.",
            "She is sitting besides of the window and reading her favorite novel.",
            "She is sitting beside the window and reading her favorite novel.",
            "She is sitting beside of the window and reading her favorite novel.",
        ],
        correct: 2,
        explanation: "Bên cạnh cửa sổ dùng beside; besides nghĩa là ngoài ra.",
    },
    {
        prompt: "Choose the grammatically correct sentence.",
        options: [
            "I will meet you on the airport at 6:30 AM tomorrow morning.",
            "I will meet you over the airport at 6:30 AM tomorrow morning.",
            "I will meet you above the airport at 6:30 AM tomorrow morning.",
            "I will meet you at the airport at 6:30 AM tomorrow morning.",
        ],
        correct: 3,
        explanation: "Địa điểm cụ thể như sân bay, điểm hẹn dùng at: at the airport.",
    },
];

export const prepositionsOfPlaceTemplate: Template = {
    id: "default-prepositions-of-place",
    title: "Giới từ chỉ vị trí (Prepositions of Place)",
    description:
        "15 giới từ chỉ vị trí trọng tâm: in/on/at, above/below/under/over, between/among, behind/in front of, next to/beside/near và inside/outside.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Giới từ chỉ vị trí (Prepositions of Place)</h1>
<h2>Phần 1: Ba giới từ cơ bản IN, ON, AT</h2>
<h3>1. IN (ở trong, bên trong không gian khép kín / khu vực rộng)</h3>
<ul><li><strong>Không gian 3 chiều, kín:</strong> <em>in the room, in a box, in the pocket, in the bag, in the car, in a taxi</em>.</li><li><strong>Khu vực địa lý rộng</strong> (thành phố, tỉnh, quốc gia, châu lục): <em>in Ho Chi Minh City, in Vietnam, in Asia, in the world</em>.</li><li><strong>Môi trường / không gian mở rộng lớn:</strong> <em>in the sky, in the park, in the garden, in the street</em> (Anh-Anh).</li><li><strong>Tài liệu / phương tiện in ấn:</strong> <em>in a book, in the newspaper, in a photo, in a mirror</em>.</li></ul>
<h3>2. ON (ở trên, có tiếp xúc với bề mặt)</h3>
<ul><li><strong>Trên bề mặt phẳng:</strong> <em>on the table, on the wall, on the floor, on the ceiling, on the shelf</em>.</li><li><strong>Phương tiện giao thông công cộng/lớn</strong> (có thể đứng, đi lại được): <em>on the bus, on the train, on the plane, on a ship</em>. Lưu ý: dùng <em>on a bike / on a motorbike / on a horse</em>.</li><li><strong>Đường phố / tầng nhà:</strong> <em>on Nguyen Hue Street, on the 2nd floor</em>.</li><li><strong>Phương tiện truyền thông / thiết bị điện tử:</strong> <em>on TV, on the radio, on the Internet, on the phone</em>.</li><li><strong>Hướng / vị trí dọc theo:</strong> <em>on the left, on the right, on the coast, on the river</em>.</li></ul>
<h3>3. AT (tại một điểm xác định, địa chỉ cụ thể)</h3>
<ul><li><strong>Địa điểm cụ thể</strong> (coi như một điểm trên bản đồ): <em>at the bus stop, at the airport, at the door, at the corner of the street, at the top/bottom of the page</em>.</li><li><strong>Địa chỉ nhà có số nhà:</strong> <em>at 123 Le Loi Street</em>.</li><li><strong>Các cụm từ chỉ nơi chốn cố định:</strong> <em>at home, at school, at work, at university, at the cinema, at a party, at the desk</em>.</li></ul>
<table><thead><tr><th>Giới từ</th><th>Dùng khi</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>AT</strong></td><td>Một điểm nhỏ / số nhà</td><td><em>at 25 Tran Hung Dao Street</em></td></tr><tr><td><strong>ON</strong></td><td>Bề mặt / tên đường / tầng lầu</td><td><em>on Tran Hung Dao Street</em></td></tr><tr><td><strong>IN</strong></td><td>Không gian kín / thành phố / quốc gia</td><td><em>in Hanoi, in Vietnam</em></td></tr></tbody></table>
<h2>Phần 2: Vị trí trên và dưới</h2>
<h3>4. ABOVE (phía trên, không tiếp xúc)</h3>
<p>Cao hơn một vật hoặc mốc nào đó, không chạm vào nhau và không nhất thiết phải thẳng đứng ngay trên đỉnh. Ví dụ: <em>The plane is flying above the clouds. The picture hangs above the sofa.</em></p>
<h3>5. BELOW (phía dưới, không tiếp xúc)</h3>
<p>Thấp hơn một vật hoặc mốc nào đó (trái nghĩa với <em>above</em>), thường dùng cho mức nhiệt độ, độ cao, thứ hạng. Ví dụ: <em>Temperatures dropped below zero last night. Sign your name below the line.</em></p>
<h3>6. UNDER (bên dưới, thẳng đứng hoặc bị che phủ bởi vật ở trên)</h3>
<p>Ở ngay bên dưới, thường bị vật phía trên che khuất hoặc bao phủ. Ví dụ: <em>The cat is sleeping under the table. She hid the letter under her pillow.</em></p>
<h3>7. OVER (phía trên, bao phủ hoặc bắc qua)</h3>
<p>Ở ngay phía trên (thẳng đứng), bao phủ lên một vật khác, hoặc băng/bắc qua từ bên này sang bên kia. Ví dụ: <em>She put a blanket over the sleeping baby. There is a wooden bridge over the river.</em></p>
<table><thead><tr><th>Cặp giới từ</th><th>Nhấn mạnh</th></tr></thead><tbody><tr><td><strong>ABOVE / BELOW</strong></td><td><strong>Mức độ, cao độ</strong>: cao hơn hoặc thấp hơn một đường chuẩn, không cần thẳng hàng, không che phủ.</td></tr><tr><td><strong>OVER / UNDER</strong></td><td><strong>Vị trí thẳng đứng, bao phủ hoặc vượt qua.</strong></td></tr></tbody></table>
<h2>Phần 3: Vị trí tương đối giữa các đối tượng</h2>
<h3>8. BETWEEN (ở giữa hai đối tượng)</h3>
<p>Ở giữa <strong>2 người / 2 vật</strong> (hoặc giữa nhiều đối tượng nhưng được liệt kê tách biệt, rõ ràng từng cái một). Cấu trúc: <code>between A and B</code>. Ví dụ: <em>The bank is between the supermarket and the post office.</em></p>
<h3>9. AMONG (ở giữa nhiều đối tượng)</h3>
<p>Ở giữa một nhóm, đám đông từ <strong>3 người/vật trở lên</strong> không được liệt kê tách biệt. Ví dụ: <em>He felt comfortable among his close friends. The house is hidden among the trees.</em></p>
<h3>10. BEHIND (phía sau)</h3>
<p>Ở đằng sau một người hoặc vật nào đó. Ví dụ: <em>There is a large garden behind our house. Stop hiding behind the door!</em></p>
<h3>11. IN FRONT OF (phía trước)</h3>
<p>Ở đằng trước một người hoặc vật nào đó (trái nghĩa với <em>behind</em>). Ví dụ: <em>He parked his car in front of the building. Please don't stand in front of the TV.</em></p>
<h3>12. NEXT TO (bên cạnh, sát ngay kề)</h3>
<p>Ở ngay sát cạnh, không có vật nào chen giữa. Ví dụ: <em>Sit next to me. The pharmacy is next to the bakery.</em></p>
<h3>13. BESIDE (kế bên)</h3>
<p>Tương đương với <em>next to</em> (ở bên cạnh), thường mang sắc thái văn viết nhẹ nhàng hơn. Lưu ý: đừng nhầm <strong>beside</strong> (bên cạnh, giới từ vị trí) với <strong>besides</strong> (ngoài ra, bên cạnh đó, từ nối). Ví dụ: <em>She sat beside the window and watched the rain.</em></p>
<h3>14. NEAR (gần)</h3>
<p>Ở khoảng cách ngắn nhưng <strong>không nhất thiết sát ngay cạnh</strong> (có thể còn có vật khác hoặc khoảng trống ở giữa). Ví dụ: <em>I live near the city center. Is there a convenience store near here?</em></p>
<h2>Phần 4: Bên trong và bên ngoài</h2>
<h3>15. INSIDE / OUTSIDE (bên trong / bên ngoài)</h3>
<ul><li><strong>INSIDE:</strong> nhấn mạnh vị trí nằm <strong>lọt hẳn vào bên trong</strong> một không gian, vật chứa (nhấn mạnh hơn <em>in</em>). Ví dụ: <em>It's raining heavily, so let's go inside the café.</em></li><li><strong>OUTSIDE:</strong> ở <strong>phía bên ngoài</strong> một không gian, tòa nhà, khu vực. Ví dụ: <em>The dog is waiting outside the gate.</em></li></ul>`,
    questions: makeQuestions(questionSpecs),
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
