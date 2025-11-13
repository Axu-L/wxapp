-- ============================================
-- 插入更多商品测试数据（用于测试分页功能）
-- 执行方式：在数据库中执行此SQL文件
-- ============================================

USE `fengyaxuan`;

-- 插入更多商品数据（共50条）
INSERT INTO `products` (`name`, `description`, `price`, `original_price`, `main_image`, `images`, `category_id`, `sales`, `stock`, `is_diy`, `is_hot`, `is_new`, `status`, `sort_order`) VALUES

-- 李白分类商品 (category_id = 1)
('静夜思主题马克杯', '以李白《静夜思》为主题设计的马克杯，杯身印有经典诗句，适合夜晚品茶思考。', 88.00, 108.00, 'https://axuxtl.xyz/wxapp-img/product1.jpg', '["https://axuxtl.xyz/wxapp-img/product1_1.jpg"]', 1, 156, 120, 1, 1, 0, 1, 11),
('将进酒酒具套装', '李白《将进酒》主题酒具，包含酒杯、酒壶，适合与好友共饮，感受诗仙豪情。', 268.00, 328.00, 'https://axuxtl.xyz/wxapp-img/product2.jpg', '["https://axuxtl.xyz/wxapp-img/product2_1.jpg"]', 1, 89, 80, 0, 1, 1, 1, 12),
('行路难主题T恤', '李白《行路难》诗句印花T恤，纯棉材质，舒适透气，展现文人风骨。', 128.00, 168.00, 'https://axuxtl.xyz/wxapp-img/product3.jpg', '["https://axuxtl.xyz/wxapp-img/product3_1.jpg"]', 1, 234, 200, 0, 1, 0, 1, 13),
('月下独酌茶具', '李白《月下独酌》主题茶具，适合独自品茶，感受诗意人生。', 198.00, 248.00, 'https://axuxtl.xyz/wxapp-img/product4.jpg', '["https://axuxtl.xyz/wxapp-img/product4_1.jpg"]', 1, 67, 90, 0, 0, 1, 1, 14),
('蜀道难登山包', '李白《蜀道难》主题登山包，实用与诗意结合，适合户外爱好者。', 358.00, 428.00, 'https://axuxtl.xyz/wxapp-img/product5.jpg', '["https://axuxtl.xyz/wxapp-img/product5_1.jpg"]', 1, 45, 60, 0, 0, 0, 1, 15),
('早发白帝城书签', '精美书签套装，印有《早发白帝城》诗句，适合阅读收藏。', 28.00, NULL, 'https://axuxtl.xyz/wxapp-img/product6.jpg', '["https://axuxtl.xyz/wxapp-img/product6_1.jpg"]', 1, 312, 300, 0, 1, 0, 1, 16),
('赠汪伦友谊手链', '以《赠汪伦》为主题的友谊手链，适合赠送给好友。', 68.00, 88.00, 'https://axuxtl.xyz/wxapp-img/product7.jpg', '["https://axuxtl.xyz/wxapp-img/product7_1.jpg"]', 1, 178, 150, 0, 1, 1, 1, 17),
('望庐山瀑布挂画', '《望庐山瀑布》诗句挂画，适合装饰书房，营造诗意氛围。', 168.00, 208.00, 'https://axuxtl.xyz/wxapp-img/product8.jpg', '["https://axuxtl.xyz/wxapp-img/product8_1.jpg"]', 1, 92, 100, 0, 0, 0, 1, 18),

-- 苏轼分类商品 (category_id = 2)
('水调歌头月饼礼盒', '苏轼《水调歌头》主题月饼礼盒，中秋佳品，适合馈赠亲友。', 298.00, 368.00, 'https://axuxtl.xyz/wxapp-img/product9.jpg', '["https://axuxtl.xyz/wxapp-img/product9_1.jpg"]', 2, 245, 180, 0, 1, 1, 1, 19),
('念奴娇·赤壁怀古茶具', '以《念奴娇·赤壁怀古》为主题的茶具套装，古朴典雅。', 368.00, 448.00, 'https://axuxtl.xyz/wxapp-img/product10.jpg', '["https://axuxtl.xyz/wxapp-img/product10_1.jpg"]', 2, 134, 100, 0, 1, 0, 1, 20),
('定风波主题雨伞', '苏轼《定风波》主题雨伞，实用与诗意并存，雨天也能感受文人情怀。', 138.00, 178.00, 'https://axuxtl.xyz/wxapp-img/product11.jpg', '["https://axuxtl.xyz/wxapp-img/product11_1.jpg"]', 2, 201, 220, 0, 1, 1, 1, 21),
('江城子·密州出猎背包', '《江城子·密州出猎》主题背包，适合旅行和户外活动。', 288.00, 348.00, 'https://axuxtl.xyz/wxapp-img/product12.jpg', '["https://axuxtl.xyz/wxapp-img/product12_1.jpg"]', 2, 78, 90, 0, 0, 0, 1, 22),
('赤壁赋笔记本', '《赤壁赋》主题笔记本，内页印有经典段落，适合记录和学习。', 58.00, 78.00, 'https://axuxtl.xyz/wxapp-img/product13.jpg', '["https://axuxtl.xyz/wxapp-img/product13_1.jpg"]', 2, 189, 200, 0, 1, 0, 1, 23),
('水调歌头音乐盒', '《水调歌头》主题音乐盒，播放古风音乐，营造诗意氛围。', 228.00, 288.00, 'https://axuxtl.xyz/wxapp-img/product14.jpg', '["https://axuxtl.xyz/wxapp-img/product14_1.jpg"]', 2, 112, 120, 0, 0, 1, 1, 24),
('苏轼词集精装本', '精美装帧的苏轼词集，适合收藏和阅读。', 88.00, 108.00, 'https://axuxtl.xyz/wxapp-img/product15.jpg', '["https://axuxtl.xyz/wxapp-img/product15_1.jpg"]', 2, 267, 250, 0, 1, 0, 1, 25),
('明月几时有香薰', '《水调歌头》主题香薰，营造温馨诗意空间。', 158.00, 198.00, 'https://axuxtl.xyz/wxapp-img/product16.jpg', '["https://axuxtl.xyz/wxapp-img/product16_1.jpg"]', 2, 145, 160, 0, 1, 1, 1, 26),

-- 杜甫分类商品 (category_id = 3)
('春夜喜雨主题雨具', '杜甫《春夜喜雨》主题雨具套装，包含雨伞和雨衣。', 198.00, 248.00, 'https://axuxtl.xyz/wxapp-img/product17.jpg', '["https://axuxtl.xyz/wxapp-img/product17_1.jpg"]', 3, 156, 140, 0, 1, 0, 1, 27),
('登高主题登山杖', '《登高》主题登山杖，实用且具有文化内涵。', 128.00, 168.00, 'https://axuxtl.xyz/wxapp-img/product18.jpg', '["https://axuxtl.xyz/wxapp-img/product18_1.jpg"]', 3, 89, 100, 0, 0, 1, 1, 28),
('茅屋为秋风所破歌书签', '精美书签，印有《茅屋为秋风所破歌》诗句。', 32.00, NULL, 'https://axuxtl.xyz/wxapp-img/product19.jpg', '["https://axuxtl.xyz/wxapp-img/product19_1.jpg"]', 3, 278, 300, 0, 1, 0, 1, 29),
('三吏三别主题明信片', '《三吏三别》主题明信片套装，适合收藏和寄送。', 48.00, 68.00, 'https://axuxtl.xyz/wxapp-img/product20.jpg', '["https://axuxtl.xyz/wxapp-img/product20_1.jpg"]', 3, 201, 250, 0, 1, 1, 1, 30),
('望岳主题挂画', '《望岳》诗句挂画，适合装饰客厅和书房。', 178.00, 228.00, 'https://axuxtl.xyz/wxapp-img/product21.jpg', '["https://axuxtl.xyz/wxapp-img/product21_1.jpg"]', 3, 123, 110, 0, 0, 0, 1, 31),
('春望主题手账', '《春望》主题手账，内页设计精美，适合记录日常。', 68.00, 88.00, 'https://axuxtl.xyz/wxapp-img/product22.jpg', '["https://axuxtl.xyz/wxapp-img/product22_1.jpg"]', 3, 234, 200, 0, 1, 0, 1, 32),
('石壕吏主题玩偶', '《石壕吏》主题文创玩偶，可爱又具有文化内涵。', 98.00, 128.00, 'https://axuxtl.xyz/wxapp-img/product23.jpg', '["https://axuxtl.xyz/wxapp-img/product23_1.jpg"]', 3, 167, 180, 0, 1, 1, 1, 33),
('月夜主题台灯', '《月夜》主题台灯，营造温馨的阅读氛围。', 188.00, 238.00, 'https://axuxtl.xyz/wxapp-img/product24.jpg', '["https://axuxtl.xyz/wxapp-img/product24_1.jpg"]', 3, 95, 100, 0, 0, 0, 1, 34),

-- 欧阳修分类商品 (category_id = 4)
('醉翁亭记主题茶具', '《醉翁亭记》主题茶具，适合与友共饮，感受文人雅趣。', 328.00, 398.00, 'https://axuxtl.xyz/wxapp-img/product25.jpg', '["https://axuxtl.xyz/wxapp-img/product25_1.jpg"]', 4, 112, 90, 0, 1, 1, 1, 35),
('生查子·元夕主题灯笼', '《生查子·元夕》主题灯笼，适合元宵节使用。', 158.00, 198.00, 'https://axuxtl.xyz/wxapp-img/product26.jpg', '["https://axuxtl.xyz/wxapp-img/product26_1.jpg"]', 4, 189, 200, 0, 1, 0, 1, 36),
('蝶恋花主题书签', '《蝶恋花》主题书签套装，精美雅致。', 38.00, 58.00, 'https://axuxtl.xyz/wxapp-img/product27.jpg', '["https://axuxtl.xyz/wxapp-img/product27_1.jpg"]', 4, 256, 280, 0, 1, 1, 1, 37),
('采桑子主题笔记本', '《采桑子》主题笔记本，适合记录诗词和灵感。', 58.00, 78.00, 'https://axuxtl.xyz/wxapp-img/product28.jpg', '["https://axuxtl.xyz/wxapp-img/product28_1.jpg"]', 4, 178, 190, 0, 0, 0, 1, 38),
('踏莎行主题帆布包', '《踏莎行》主题帆布包，实用且具有文化气息。', 88.00, 118.00, 'https://axuxtl.xyz/wxapp-img/product29.jpg', '["https://axuxtl.xyz/wxapp-img/product29_1.jpg"]', 4, 145, 160, 0, 1, 0, 1, 39),
('浪淘沙主题马克杯', '《浪淘沙》主题马克杯，适合日常使用。', 78.00, 98.00, 'https://axuxtl.xyz/wxapp-img/product30.jpg', '["https://axuxtl.xyz/wxapp-img/product30_1.jpg"]', 4, 223, 240, 0, 1, 1, 1, 40),
('玉楼春主题香囊', '《玉楼春》主题香囊，适合随身携带。', 48.00, 68.00, 'https://axuxtl.xyz/wxapp-img/product31.jpg', '["https://axuxtl.xyz/wxapp-img/product31_1.jpg"]', 4, 198, 220, 0, 0, 0, 1, 41),
('诉衷情主题手链', '《诉衷情》主题手链，精致典雅。', 68.00, 88.00, 'https://axuxtl.xyz/wxapp-img/product32.jpg', '["https://axuxtl.xyz/wxapp-img/product32_1.jpg"]', 4, 134, 150, 0, 1, 0, 1, 42),

-- 王维分类商品 (category_id = 5)
('山居秋暝主题香薰', '《山居秋暝》主题香薰，营造宁静山居氛围。', 168.00, 208.00, 'https://axuxtl.xyz/wxapp-img/product33.jpg', '["https://axuxtl.xyz/wxapp-img/product33_1.jpg"]', 5, 156, 140, 0, 1, 1, 1, 43),
('送元二使安西主题茶具', '《送元二使安西》主题茶具，适合送别友人时使用。', 298.00, 368.00, 'https://axuxtl.xyz/wxapp-img/product34.jpg', '["https://axuxtl.xyz/wxapp-img/product34_1.jpg"]', 5, 89, 100, 0, 1, 0, 1, 44),
('使至塞上主题挂画', '《使至塞上》主题挂画，展现边塞风光。', 188.00, 238.00, 'https://axuxtl.xyz/wxapp-img/product35.jpg', '["https://axuxtl.xyz/wxapp-img/product35_1.jpg"]', 5, 112, 120, 0, 0, 1, 1, 45),
('相思主题手链', '《相思》主题手链，适合表达思念之情。', 78.00, 98.00, 'https://axuxtl.xyz/wxapp-img/product36.jpg', '["https://axuxtl.xyz/wxapp-img/product36_1.jpg"]', 5, 234, 250, 0, 1, 0, 1, 46),
('鹿柴主题书签', '《鹿柴》主题书签，精美雅致。', 32.00, NULL, 'https://axuxtl.xyz/wxapp-img/product37.jpg', '["https://axuxtl.xyz/wxapp-img/product37_1.jpg"]', 5, 289, 300, 0, 1, 1, 1, 47),
('竹里馆主题茶垫', '《竹里馆》主题茶垫，适合茶道使用。', 58.00, 78.00, 'https://axuxtl.xyz/wxapp-img/product38.jpg', '["https://axuxtl.xyz/wxapp-img/product38_1.jpg"]', 5, 167, 180, 0, 0, 0, 1, 48),
('鸟鸣涧主题音乐盒', '《鸟鸣涧》主题音乐盒，播放自然声音，放松心情。', 218.00, 278.00, 'https://axuxtl.xyz/wxapp-img/product39.jpg', '["https://axuxtl.xyz/wxapp-img/product39_1.jpg"]', 5, 123, 130, 0, 1, 0, 1, 49),
('终南别业主题背包', '《终南别业》主题背包，适合旅行使用。', 268.00, 328.00, 'https://axuxtl.xyz/wxapp-img/product40.jpg', '["https://axuxtl.xyz/wxapp-img/product40_1.jpg"]', 5, 78, 90, 0, 0, 1, 1, 50),

-- 白居易分类商品 (category_id = 6)
('长恨歌主题笔记本', '《长恨歌》主题笔记本，内页设计精美，适合记录。', 68.00, 88.00, 'https://axuxtl.xyz/wxapp-img/product41.jpg', '["https://axuxtl.xyz/wxapp-img/product41_1.jpg"]', 6, 201, 220, 0, 1, 1, 1, 51),
('琵琶行主题音乐盒', '《琵琶行》主题音乐盒，播放古风音乐。', 238.00, 298.00, 'https://axuxtl.xyz/wxapp-img/product42.jpg', '["https://axuxtl.xyz/wxapp-img/product42_1.jpg"]', 6, 145, 160, 0, 1, 0, 1, 52),
('赋得古原草送别主题书签', '《赋得古原草送别》主题书签，适合送别友人。', 38.00, 58.00, 'https://axuxtl.xyz/wxapp-img/product43.jpg', '["https://axuxtl.xyz/wxapp-img/product43_1.jpg"]', 6, 267, 280, 0, 1, 1, 1, 53),
('钱塘湖春行主题明信片', '《钱塘湖春行》主题明信片套装，展现西湖春色。', 48.00, 68.00, 'https://axuxtl.xyz/wxapp-img/product44.jpg', '["https://axuxtl.xyz/wxapp-img/product44_1.jpg"]', 6, 189, 200, 0, 0, 0, 1, 54),
('忆江南主题茶具', '《忆江南》主题茶具，适合品茶思乡。', 318.00, 388.00, 'https://axuxtl.xyz/wxapp-img/product45.jpg', '["https://axuxtl.xyz/wxapp-img/product45_1.jpg"]', 6, 112, 100, 0, 1, 0, 1, 55),
('卖炭翁主题玩偶', '《卖炭翁》主题文创玩偶，可爱有趣。', 98.00, 128.00, 'https://axuxtl.xyz/wxapp-img/product46.jpg', '["https://axuxtl.xyz/wxapp-img/product46_1.jpg"]', 6, 178, 190, 0, 1, 1, 1, 56),
('暮江吟主题挂画', '《暮江吟》主题挂画，展现江边暮色。', 178.00, 228.00, 'https://axuxtl.xyz/wxapp-img/product47.jpg', '["https://axuxtl.xyz/wxapp-img/product47_1.jpg"]', 6, 134, 140, 0, 0, 0, 1, 57),
('问刘十九主题酒具', '《问刘十九》主题酒具，适合与友共饮。', 248.00, 308.00, 'https://axuxtl.xyz/wxapp-img/product48.jpg', '["https://axuxtl.xyz/wxapp-img/product48_1.jpg"]', 6, 156, 170, 0, 1, 0, 1, 58),
('大林寺桃花主题香薰', '《大林寺桃花》主题香薰，营造春日氛围。', 158.00, 198.00, 'https://axuxtl.xyz/wxapp-img/product49.jpg', '["https://axuxtl.xyz/wxapp-img/product49_1.jpg"]', 6, 223, 240, 0, 1, 1, 1, 59),
('池上主题茶垫', '《池上》主题茶垫，精致典雅。', 58.00, 78.00, 'https://axuxtl.xyz/wxapp-img/product50.jpg', '["https://axuxtl.xyz/wxapp-img/product50_1.jpg"]', 6, 201, 220, 0, 0, 0, 1, 60);

-- 插入商品标签关联数据（为新增商品添加标签）
INSERT INTO `product_tag_relations` (`product_id`, `tag_id`) VALUES
-- 商品11-20的标签
(11, 1), (11, 4), (11, 5),  -- 静夜思主题马克杯：热销、国风、文创
(12, 1), (12, 3), (12, 4),  -- 将进酒酒具套装：热销、限量款、国风
(13, 1), (13, 6),  -- 行路难主题T恤：热销、推荐
(14, 2), (14, 4),  -- 月下独酌茶具：新品、国风
(15, 6),  -- 蜀道难登山包：推荐
(16, 1), (16, 5), (16, 6),  -- 早发白帝城书签：热销、文创、推荐
(17, 1), (17, 2), (17, 6),  -- 赠汪伦友谊手链：热销、新品、推荐
(18, 4), (18, 5),  -- 望庐山瀑布挂画：国风、文创
(19, 1), (19, 2), (19, 4),  -- 水调歌头月饼礼盒：热销、新品、国风
(20, 1), (20, 4), (20, 7),  -- 念奴娇·赤壁怀古茶具：热销、国风、旗舰

-- 商品21-30的标签
(21, 1), (21, 2), (21, 6),  -- 定风波主题雨伞：热销、新品、推荐
(22, 6),  -- 江城子·密州出猎背包：推荐
(23, 1), (23, 5), (23, 6),  -- 赤壁赋笔记本：热销、文创、推荐
(24, 2), (24, 4),  -- 水调歌头音乐盒：新品、国风
(25, 1), (25, 5), (25, 6),  -- 苏轼词集精装本：热销、文创、推荐
(26, 1), (26, 2), (26, 4),  -- 明月几时有香薰：热销、新品、国风
(27, 1), (27, 4), (27, 6),  -- 春夜喜雨主题雨具：热销、国风、推荐
(28, 2), (28, 6),  -- 登高主题登山杖：新品、推荐
(29, 1), (29, 5), (29, 6),  -- 茅屋为秋风所破歌书签：热销、文创、推荐
(30, 1), (30, 2), (30, 6),  -- 三吏三别主题明信片：热销、新品、推荐

-- 商品31-40的标签
(31, 4), (31, 5),  -- 望岳主题挂画：国风、文创
(32, 1), (32, 5), (32, 6),  -- 春望主题手账：热销、文创、推荐
(33, 1), (33, 2), (33, 6),  -- 石壕吏主题玩偶：热销、新品、推荐
(34, 4), (34, 5),  -- 月夜主题台灯：国风、文创
(35, 1), (35, 2), (35, 4),  -- 醉翁亭记主题茶具：热销、新品、国风
(36, 1), (36, 4), (36, 6),  -- 生查子·元夕主题灯笼：热销、国风、推荐
(37, 1), (37, 2), (37, 5),  -- 蝶恋花主题书签：热销、新品、文创
(38, 5), (38, 6),  -- 采桑子主题笔记本：文创、推荐
(39, 1), (39, 6),  -- 踏莎行主题帆布包：热销、推荐
(40, 1), (40, 2), (40, 6),  -- 浪淘沙主题马克杯：热销、新品、推荐

-- 商品41-50的标签
(41, 5), (41, 6),  -- 玉楼春主题香囊：文创、推荐
(42, 1), (42, 6),  -- 诉衷情主题手链：热销、推荐
(43, 1), (43, 2), (43, 4),  -- 山居秋暝主题香薰：热销、新品、国风
(44, 1), (44, 4), (44, 7),  -- 送元二使安西主题茶具：热销、国风、旗舰
(45, 2), (45, 4),  -- 使至塞上主题挂画：新品、国风
(46, 1), (46, 6),  -- 相思主题手链：热销、推荐
(47, 1), (47, 2), (47, 5),  -- 鹿柴主题书签：热销、新品、文创
(48, 5), (48, 6),  -- 竹里馆主题茶垫：文创、推荐
(49, 1), (49, 4),  -- 鸟鸣涧主题音乐盒：热销、国风
(50, 6),  -- 终南别业主题背包：推荐

-- 商品51-60的标签
(51, 1), (51, 2), (51, 5),  -- 长恨歌主题笔记本：热销、新品、文创
(52, 1), (52, 4), (52, 7),  -- 琵琶行主题音乐盒：热销、国风、旗舰
(53, 1), (53, 2), (53, 5),  -- 赋得古原草送别主题书签：热销、新品、文创
(54, 5), (54, 6),  -- 钱塘湖春行主题明信片：文创、推荐
(55, 1), (55, 4), (55, 7),  -- 忆江南主题茶具：热销、国风、旗舰
(56, 1), (56, 2), (56, 6),  -- 卖炭翁主题玩偶：热销、新品、推荐
(57, 4), (57, 5),  -- 暮江吟主题挂画：国风、文创
(58, 1), (58, 4), (58, 6),  -- 问刘十九主题酒具：热销、国风、推荐
(59, 1), (59, 2), (59, 4),  -- 大林寺桃花主题香薰：热销、新品、国风
(60, 5), (60, 6);  -- 池上主题茶垫：文创、推荐

-- 插入完成提示
SELECT '商品数据插入完成！共插入50条新商品数据。' AS message;








