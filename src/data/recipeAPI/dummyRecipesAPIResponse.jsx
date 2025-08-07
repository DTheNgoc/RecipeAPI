// Dữ liệu công thức giả định - Sẽ được coi là phản hồi từ API
const dummyRecipesAPIResponse = [
  {
    id: 1,
    name: 'Phở Bò Truyền Thống',
    cuisine: 'Việt Nam',
    mealType: 'Món chính',
    prepTime: '60-90 phút',
    servings: '4 người',
    image: 'https://placehold.co/400x250/C8E6C9/000000?text=Pho+Bo',
    description: 'Món phở bò truyền thống nổi tiếng của Việt Nam với nước dùng ngọt thanh từ xương bò, thịt bò mềm và hương thơm đặc trưng của các loại gia vị.',
    ingredients: [
      'Xương bò: 1kg', 'Thịt bò (nạm, gầu): 500g', 'Bánh phở: 500g',
      'Hành tây: 1 củ', 'Gừng: 1 củ', 'Hồi, quế, thảo quả', 'Hành lá, ngò gai, chanh, ớt', 'Gia vị'
    ],
    instructions: [
      'Hầm xương bò lấy nước dùng trong 3-4 tiếng.',
      'Luộc thịt bò, thái lát mỏng.',
      'Nướng hành tây, gừng, rang hồi, quế, thảo quả cho thơm.',
      'Cho các nguyên liệu đã chuẩn bị vào nồi nước dùng, nêm nếm gia vị.',
      'Trần bánh phở, xếp thịt, hành, ngò vào tô, chan nước dùng nóng hổi.',
      'Ăn kèm chanh, ớt, tương ớt.'
    ],
    dietaryTags: ['Không gluten', 'Giàu protein']
  },
  {
    id: 2,
    name: 'Gà Sốt Cam',
    cuisine: 'Châu Á',
    mealType: 'Món chính',
    prepTime: '30-45 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/FFECB3/000000?text=Ga+Sot+Cam',
    description: 'Gà sốt cam chua ngọt hấp dẫn, dễ chế biến, mang đậm hương vị Á Đông, thích hợp cho bữa cơm gia đình.',
    ingredients: [
      'Ức gà: 300g', 'Nước cam: 150ml', 'Nước tương: 2 muỗng canh',
      'Mật ong: 1 muỗng canh', 'Bột ngô: 1 muỗng cà phê', 'Tỏi băm', 'Hành lá'
    ],
    instructions: [
      'Thái gà miếng vừa ăn, ướp với chút muối tiêu.',
      'Pha nước sốt: nước cam, nước tương, mật ong, bột ngô.',
      'Phi thơm tỏi, cho gà vào chiên vàng đều các mặt.',
      'Đổ nước sốt vào, đun nhỏ lửa đến khi sốt sánh lại.',
      'Rắc hành lá thái nhỏ, dùng nóng với cơm.'
    ],
    dietaryTags: ['Ít béo', 'Nhanh chóng']
  },
  {
    id: 3,
    name: 'Salad Caesar',
    cuisine: 'Phương Tây',
    mealType: 'Món khai vị',
    prepTime: '15-20 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/A7D9FF/000000?text=Salad+Caesar',
    description: 'Salad Caesar tươi mát, giàu chất xơ và dễ chế biến, phù hợp với thực đơn ăn nhẹ hoặc ăn kiêng.',
    ingredients: [
      'Rau xà lách Romaine: 1 cây', 'Bánh mì croutons: 1 chén', 'Phô mai Parmesan bào: 1/2 chén',
      'Sốt Caesar: 4 muỗng canh', 'Thịt gà nướng (tùy chọn): 100g'
    ],
    instructions: [
      'Rửa sạch xà lách, để ráo, xé miếng vừa ăn.',
      'Thái gà nướng (nếu có).',
      'Trộn xà lách, gà, croutons với sốt Caesar.',
      'Rắc phô mai Parmesan lên trên và thưởng thức.'
    ],
    dietaryTags: ['Ăn kiêng', 'Thực phẩm tươi']
  },
  {
    id: 4,
    name: 'Mì Ý Sốt Cà Chua Thịt Băm',
    cuisine: 'Ý',
    mealType: 'Món chính',
    prepTime: '30-40 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/DCEDC8/000000?text=Mi+Y+Sot+Ca',
    description: 'Mì Ý sốt cà chua thịt băm đậm đà, dễ làm, giàu dinh dưỡng và thích hợp cho bữa tối ấm cúng.',
    ingredients: [
      'Mì Ý: 200g', 'Thịt bò băm: 150g', 'Cà chua: 2 quả', 'Hành tây: 1/2 củ',
      'Tỏi: 2 tép', 'Sốt cà chua đóng hộp: 100g', 'Dầu ô liu', 'Gia vị'
    ],
    instructions: [
      'Luộc mì Ý theo hướng dẫn trên bao bì.',
      'Phi thơm hành tây, tỏi băm, cho thịt bò băm vào xào săn.',
      'Thêm cà chua thái hạt lựu, sốt cà chua, nêm nếm gia vị, đun nhỏ lửa 15 phút.',
      'Trộn mì Ý với sốt, dùng nóng.'
    ],
    dietaryTags: ['Thực phẩm tiện lợi', 'Giàu carb']
  },
  {
    id: 5,
    name: 'Bánh Mì Kẹp Thịt (Burger)',
    cuisine: 'Mỹ',
    mealType: 'Món chính',
    prepTime: '25-35 phút',
    servings: '1 người',
    image: 'https://placehold.co/400x250/FFD700/000000?text=Burger',
    description: 'Bánh mì burger kiểu Mỹ nhanh gọn, dễ làm, hấp dẫn với lớp thịt bò nướng và phô mai tan chảy.',
    ingredients: [
      'Bánh mì burger: 1 cái', 'Thịt bò xay: 150g', 'Phô mai lát: 1 lát',
      'Rau xà lách, cà chua, hành tây', 'Sốt (ketchup, mù tạt)', 'Dầu ăn'
    ],
    instructions: [
      'Nặn thịt bò thành miếng tròn, chiên hoặc nướng chín.',
      'Nướng bánh mì burger.',
      'Xếp xà lách, cà chua, hành tây, thịt, phô mai vào bánh mì.',
      'Thêm sốt và thưởng thức.'
    ],
    dietaryTags: ['Nhanh gọn', 'Thực phẩm đường phố']
  },
  {
    id: 6,
    name: 'Cà Ri Gà Thái',
    cuisine: 'Thái Lan',
    mealType: 'Món chính',
    prepTime: '40-50 phút',
    servings: '3 người',
    image: 'https://placehold.co/400x250/FFC0CB/000000?text=Ca+Ri+Ga+Thai',
    description: 'Món cà ri gà Thái đậm đà hương vị, thơm lừng mùi nước cốt dừa và các loại gia vị đặc trưng của Thái Lan.',
    ingredients: [
      'Thịt gà: 400g', 'Nước cốt dừa: 400ml', 'Sốt cà ri Thái đỏ: 2 muỗng canh',
      'Khoai tây: 1 củ', 'Cà rốt: 1 củ', 'Hành tây: 1/2 củ', 'Lá chanh, sả, ớt', 'Gia vị'
    ],
    instructions: [
      'Thái gà miếng vừa ăn, khoai tây, cà rốt thái hạt lựu.',
      'Phi thơm sả, ớt, cho sốt cà ri vào xào thơm.',
      'Thêm gà vào xào săn, sau đó cho nước cốt dừa, khoai tây, cà rốt vào.',
      'Đun nhỏ lửa đến khi gà và rau củ chín mềm, nêm nếm gia vị.',
      'Rắc lá chanh thái nhỏ, dùng nóng với cơm.'
    ],
    dietaryTags: ['Cay', 'Đậm đà', 'Không gluten']
  },
  {
    id: 7,
    name: 'Bún Chả Hà Nội',
    cuisine: 'Việt Nam',
    mealType: 'Món chính',
    prepTime: '60-75 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/B0E0E6/000000?text=Bun+Cha',
    description: 'Món bún chả Hà Nội trứ danh với chả nướng thơm lừng, bún tươi và nước chấm chua ngọt đậm đà.',
    ingredients: [
      'Thịt ba chỉ: 200g', 'Thịt nạc vai băm: 200g', 'Bún tươi: 500g',
      'Nước mắm, đường, giấm, tỏi, ớt', 'Đu đủ xanh, cà rốt', 'Rau sống'
    ],
    instructions: [
      'Ướp thịt ba chỉ và thịt nạc vai băm với gia vị, nướng chín.',
      'Pha nước chấm chua ngọt với đu đủ xanh, cà rốt thái lát.',
      'Trần bún tươi, xếp chả, bún, rau sống vào tô, chan nước chấm.'
    ],
    dietaryTags: ['Truyền thống', 'Đậm đà']
  },
  {
    id: 8,
    name: 'Sushi Cuộn Cá Hồi',
    cuisine: 'Nhật Bản',
    mealType: 'Món khai vị',
    prepTime: '20-30 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/FFB6C1/000000?text=Sushi',
    description: 'Sushi cuộn cá hồi tươi ngon, đơn giản và dễ làm tại nhà, mang đậm hương vị Nhật Bản.',
    ingredients: [
      'Cơm sushi: 200g', 'Lá rong biển Nori: 2 lá', 'Cá hồi tươi: 100g',
      'Dưa chuột, bơ', 'Nước tương, wasabi, gừng hồng'
    ],
    instructions: [
      'Trải lá rong biển lên mành tre, dàn đều cơm sushi.',
      'Xếp cá hồi, dưa chuột, bơ thái sợi lên cơm.',
      'Cuộn chặt tay, thái miếng vừa ăn.',
      'Dùng kèm nước tương, wasabi, gừng hồng.'
    ],
    dietaryTags: ['Hải sản', 'Ăn sống', 'Không gluten']
  },
  {
    id: 9,
    name: 'Pizza Margherita',
    cuisine: 'Ý',
    mealType: 'Món chính',
    prepTime: '45-60 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/DDA0DD/000000?text=Pizza',
    description: 'Pizza Margherita cổ điển với lớp phô mai tan chảy, sốt cà chua tươi và lá húng quế thơm lừng.',
    ingredients: [
      'Đế pizza: 1 cái', 'Sốt cà chua: 3 muỗng canh', 'Phô mai Mozzarella: 100g',
      'Lá húng quế tươi', 'Dầu ô liu'
    ],
    instructions: [
      'Phết sốt cà chua lên đế pizza.',
      'Rải phô mai Mozzarella, xếp lá húng quế.',
      'Nướng ở nhiệt độ cao đến khi phô mai chảy vàng.',
      'Rưới chút dầu ô liu và thưởng thức.'
    ],
    dietaryTags: ['Ăn chay', 'Phô mai']
  },
  {
    id: 10,
    name: 'Súp Bí Đỏ Kem',
    cuisine: 'Phương Tây',
    mealType: 'Món khai vị',
    prepTime: '30-40 phút',
    servings: '2 người',
    image: 'https://placehold.co/400x250/F0E68C/000000?text=Sup+Bi+Do',
    description: 'Món súp bí đỏ kem mịn màng, ngọt ngào và bổ dưỡng, thích hợp cho mọi lứa tuổi.',
    ingredients: [
      'Bí đỏ: 500g', 'Kem tươi: 100ml', 'Hành tây: 1/2 củ', 'Tỏi: 1 tép',
      'Nước dùng gà/rau củ: 500ml', 'Dầu ô liu', 'Muối, tiêu'
    ],
    instructions: [
      'Gọt vỏ bí đỏ, thái miếng, hấp hoặc luộc chín mềm.',
      'Phi thơm hành tây, tỏi, cho bí đỏ vào xào sơ.',
      'Đổ nước dùng vào, đun sôi, sau đó xay nhuyễn.',
      'Đổ lại vào nồi, thêm kem tươi, nêm nếm gia vị, đun nhỏ lửa đến khi súp sánh lại.'
    ],
    dietaryTags: ['Ăn chay', 'Giàu vitamin', 'Không gluten']
  },
  {
    id: 11,
    name: 'Bò Bít Tết',
    cuisine: 'Phương Tây',
    mealType: 'Món chính',
    prepTime: '20-30 phút',
    servings: '1 người',
    image: 'https://placehold.co/400x250/D3D3D3/000000?text=Bo+Bit+Tet',
    description: 'Món bò bít tết thơm ngon, mềm mọng, dễ dàng chế biến tại nhà với hương vị đặc trưng.',
    ingredients: [
      'Thịt thăn bò: 200g', 'Bơ: 1 muỗng canh', 'Tỏi: 2 tép', 'Hương thảo: 1 nhánh',
      'Dầu ô liu', 'Muối, tiêu'
    ],
    instructions: [
      'Ướp thịt bò với muối, tiêu, dầu ô liu.',
      'Làm nóng chảo, cho bơ, tỏi, hương thảo vào.',
      'Áp chảo thịt bò mỗi mặt 2-3 phút tùy độ chín mong muốn.',
      'Để thịt nghỉ 5 phút trước khi thái và thưởng thức.'
    ],
    dietaryTags: ['Giàu protein', 'Ít carb']
  },
  {
    id: 12,
    name: 'Gỏi Cuốn',
    cuisine: 'Việt Nam',
    mealType: 'Món khai vị',
    prepTime: '25-35 phút',
    servings: '4 người',
    image: 'https://placehold.co/400x250/90EE90/000000?text=Goi+Cuon',
    description: 'Gỏi cuốn tươi mát, thanh đạm với tôm, thịt, rau sống và bún, chấm kèm nước mắm chua ngọt hoặc tương đậu.',
    ingredients: [
      'Bánh tráng: 1 gói', 'Tôm tươi: 200g', 'Thịt ba chỉ: 200g', 'Bún tươi: 200g',
      'Xà lách, rau thơm', 'Hẹ', 'Nước chấm'
    ],
    instructions: [
      'Luộc tôm, thịt, thái lát.',
      'Nhúng bánh tráng qua nước, xếp rau, bún, tôm, thịt, hẹ lên.',
      'Cuộn chặt tay.',
      'Dùng kèm nước mắm chua ngọt hoặc tương đậu.'
    ],
    dietaryTags: ['Tươi mát', 'Ít béo', 'Không gluten']
  },
  {
    id: 13,
    name: 'Gỏi Cuốn',
    cuisine: 'Việt Nam',
    mealType: 'Món khai vị',
    prepTime: '25-35 phút',
    servings: '4 người',
    image: 'https://placehold.co/400x250/90EE90/000000?text=Goi+Cuon',
    description: 'Gỏi cuốn tươi mát, thanh đạm với tôm, thịt, rau sống và bún, chấm kèm nước mắm chua ngọt hoặc tương đậu.',
    ingredients: [
      'Bánh tráng: 1 gói', 'Tôm tươi: 200g', 'Thịt ba chỉ: 200g', 'Bún tươi: 200g',
      'Xà lách, rau thơm', 'Hẹ', 'Nước chấm'
    ],
    instructions: [
      'Luộc tôm, thịt, thái lát.',
      'Nhúng bánh tráng qua nước, xếp rau, bún, tôm, thịt, hẹ lên.',
      'Cuộn chặt tay.',
      'Dùng kèm nước mắm chua ngọt hoặc tương đậu.'
    ],
    dietaryTags: ['Tươi mát', 'Ít béo', 'Không gluten']
  },
  {
    id: 14,
    name: 'Gỏi Cuốn',
    cuisine: 'Việt Nam',
    mealType: 'Món khai vị',
    prepTime: '25-35 phút',
    servings: '4 người',
    image: 'https://placehold.co/400x250/90EE90/000000?text=Goi+Cuon',
    description: 'Gỏi cuốn tươi mát, thanh đạm với tôm, thịt, rau sống và bún, chấm kèm nước mắm chua ngọt hoặc tương đậu.',
    ingredients: [
      'Bánh tráng: 1 gói', 'Tôm tươi: 200g', 'Thịt ba chỉ: 200g', 'Bún tươi: 200g',
      'Xà lách, rau thơm', 'Hẹ', 'Nước chấm'
    ],
    instructions: [
      'Luộc tôm, thịt, thái lát.',
      'Nhúng bánh tráng qua nước, xếp rau, bún, tôm, thịt, hẹ lên.',
      'Cuộn chặt tay.',
      'Dùng kèm nước mắm chua ngọt hoặc tương đậu.'
    ],
    dietaryTags: ['Tươi mát', 'Ít béo', 'Không gluten']
  },
  {
    id: 15,
    name: 'Gỏi Cuốn',
    cuisine: 'Việt Nam',
    mealType: 'Món khai vị',
    prepTime: '25-35 phút',
    servings: '4 người',
    image: 'https://placehold.co/400x250/90EE90/000000?text=Goi+Cuon',
    description: 'Gỏi cuốn tươi mát, thanh đạm với tôm, thịt, rau sống và bún, chấm kèm nước mắm chua ngọt hoặc tương đậu.',
    ingredients: [
      'Bánh tráng: 1 gói', 'Tôm tươi: 200g', 'Thịt ba chỉ: 200g', 'Bún tươi: 200g',
      'Xà lách, rau thơm', 'Hẹ', 'Nước chấm'
    ],
    instructions: [
      'Luộc tôm, thịt, thái lát.',
      'Nhúng bánh tráng qua nước, xếp rau, bún, tôm, thịt, hẹ lên.',
      'Cuộn chặt tay.',
      'Dùng kèm nước mắm chua ngọt hoặc tương đậu.'
    ],
    dietaryTags: ['Tươi mát', 'Ít béo', 'Không gluten']
  },
];

export default dummyRecipesAPIResponse;