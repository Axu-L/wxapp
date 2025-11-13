-- ============================================
-- 风雅轩小程序数据库 SQL 文件
-- 版本：v1.0
-- 创建日期：2024-01-01
-- 说明：包含数据库创建、表结构创建和初始测试数据
-- ============================================

-- 删除数据库（如果存在）
DROP DATABASE IF EXISTS `fengyaxuan`;

-- 创建数据库
CREATE DATABASE `fengyaxuan` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE `fengyaxuan`;

-- ============================================
-- 1. 用户表
-- ============================================
CREATE TABLE `users` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `openid` VARCHAR(100) NOT NULL COMMENT '微信openid（唯一）',
  `unionid` VARCHAR(100) DEFAULT NULL COMMENT '微信unionid',
  `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称',
  `avatar` VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
  `phone` VARCHAR(20) DEFAULT NULL COMMENT '手机号',
  `gender` TINYINT DEFAULT 0 COMMENT '性别：0-男，1-女，2-保密',
  `email` VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
  `address` VARCHAR(500) DEFAULT NULL COMMENT '收货地址',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_openid` (`openid`),
  KEY `idx_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ============================================
-- 2. 商品分类表
-- ============================================
CREATE TABLE `product_categories` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '分类ID',
  `name` VARCHAR(50) NOT NULL COMMENT '分类名称',
  `icon` VARCHAR(500) DEFAULT NULL COMMENT '分类图标URL',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序顺序',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：0-禁用，1-启用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品分类表';

-- ============================================
-- 3. 商品表
-- ============================================
CREATE TABLE `products` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '商品ID',
  `name` VARCHAR(200) NOT NULL COMMENT '商品名称',
  `description` TEXT COMMENT '商品描述',
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '商品价格',
  `original_price` DECIMAL(10,2) DEFAULT NULL COMMENT '原价',
  `main_image` VARCHAR(500) DEFAULT NULL COMMENT '主图URL',
  `images` TEXT COMMENT '商品图片列表（JSON数组）',
  `category_id` BIGINT DEFAULT NULL COMMENT '分类ID',
  `sales` INT NOT NULL DEFAULT 0 COMMENT '销量',
  `stock` INT NOT NULL DEFAULT 0 COMMENT '库存',
  `is_diy` TINYINT NOT NULL DEFAULT 0 COMMENT '是否支持DIY：0-否，1-是',
  `is_hot` TINYINT NOT NULL DEFAULT 0 COMMENT '是否热门：0-否，1-是',
  `is_new` TINYINT NOT NULL DEFAULT 0 COMMENT '是否新品：0-否，1-是',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：0-下架，1-上架',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序顺序',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_category_id` (`category_id`),
  KEY `idx_status_sort` (`status`, `sort_order`),
  KEY `idx_hot_new` (`is_hot`, `is_new`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `product_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品表';

-- ============================================
-- 4. 商品标签表
-- ============================================
CREATE TABLE `product_tags` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '标签ID',
  `name` VARCHAR(50) NOT NULL COMMENT '标签名称',
  `color` VARCHAR(20) DEFAULT '#FFE3CD' COMMENT '标签颜色',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品标签表';

-- ============================================
-- 5. 商品标签关联表
-- ============================================
CREATE TABLE `product_tag_relations` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '关联ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `tag_id` BIGINT NOT NULL COMMENT '标签ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_tag` (`product_id`, `tag_id`),
  KEY `idx_product_id` (`product_id`),
  KEY `idx_tag_id` (`tag_id`),
  CONSTRAINT `fk_tag_relations_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tag_relations_tag` FOREIGN KEY (`tag_id`) REFERENCES `product_tags` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品标签关联表';

-- ============================================
-- 6. 购物车表
-- ============================================
CREATE TABLE `cart` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '购物车ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `quantity` INT NOT NULL DEFAULT 1 COMMENT '数量',
  `diy_design_id` BIGINT DEFAULT NULL COMMENT 'DIY设计ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_product_diy` (`user_id`, `product_id`, `diy_design_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_diy_design_id` (`diy_design_id`),
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='购物车表';

-- ============================================
-- 7. 订单表
-- ============================================
CREATE TABLE `orders` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '订单ID',
  `order_no` VARCHAR(50) NOT NULL COMMENT '订单号（唯一）',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `total_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '订单总金额',
  `discount_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '优惠金额',
  `pay_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '实付金额',
  `status` TINYINT NOT NULL DEFAULT 0 COMMENT '订单状态：0-待支付，1-已支付，2-已发货，3-已完成，4-已取消，5-已退款',
  `pay_type` TINYINT DEFAULT NULL COMMENT '支付方式：1-微信支付，2-支付宝',
  `pay_time` DATETIME DEFAULT NULL COMMENT '支付时间',
  `receiver_name` VARCHAR(50) NOT NULL COMMENT '收货人姓名',
  `receiver_phone` VARCHAR(20) NOT NULL COMMENT '收货人电话',
  `receiver_address` VARCHAR(500) NOT NULL COMMENT '收货地址',
  `remark` VARCHAR(500) DEFAULT NULL COMMENT '订单备注',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status_created` (`status`, `created_at`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单表';

-- ============================================
-- 8. 订单商品表
-- ============================================
CREATE TABLE `order_items` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '订单商品ID',
  `order_id` BIGINT NOT NULL COMMENT '订单ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `product_name` VARCHAR(200) NOT NULL COMMENT '商品名称（快照）',
  `product_image` VARCHAR(500) DEFAULT NULL COMMENT '商品图片（快照）',
  `product_price` DECIMAL(10,2) NOT NULL COMMENT '商品单价（快照）',
  `quantity` INT NOT NULL DEFAULT 1 COMMENT '数量',
  `diy_design_id` BIGINT DEFAULT NULL COMMENT 'DIY设计ID',
  `subtotal` DECIMAL(10,2) NOT NULL COMMENT '小计金额',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_product_id` (`product_id`),
  KEY `idx_diy_design_id` (`diy_design_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单商品表';

-- ============================================
-- 9. DIY设计表
-- ============================================
CREATE TABLE `diy_designs` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '设计ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `name` VARCHAR(200) DEFAULT NULL COMMENT '设计名称',
  `design_data` TEXT NOT NULL COMMENT '设计数据（JSON格式）',
  `preview_image` VARCHAR(500) DEFAULT NULL COMMENT '预览图URL',
  `product_type` VARCHAR(50) DEFAULT '马克杯' COMMENT '产品类型',
  `is_draft` TINYINT NOT NULL DEFAULT 0 COMMENT '是否草稿：0-否，1-是',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：0-已删除，1-正常',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_draft` (`user_id`, `is_draft`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_diy_designs_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='DIY设计表';

-- ============================================
-- 10. 诗词创作记录表
-- ============================================
CREATE TABLE `poem_creations` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `title` VARCHAR(200) DEFAULT NULL COMMENT '诗词标题',
  `content` TEXT NOT NULL COMMENT '诗词内容',
  `theme` VARCHAR(100) DEFAULT NULL COMMENT '创作主题',
  `share_image` VARCHAR(500) DEFAULT NULL COMMENT '分享图片URL',
  `view_count` INT NOT NULL DEFAULT 0 COMMENT '查看次数',
  `like_count` INT NOT NULL DEFAULT 0 COMMENT '点赞次数',
  `is_public` TINYINT NOT NULL DEFAULT 0 COMMENT '是否公开：0-私有，1-公开',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：0-已删除，1-正常',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_public_created` (`is_public`, `created_at`),
  KEY `idx_theme` (`theme`),
  CONSTRAINT `fk_poem_creations_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='诗词创作记录表';

-- ============================================
-- 11. 商品收藏表
-- ============================================
CREATE TABLE `product_favorites` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '收藏ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_product` (`user_id`, `product_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_product_id` (`product_id`),
  CONSTRAINT `fk_favorites_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_favorites_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品收藏表';

-- ============================================
-- 12. 用户足迹表
-- ============================================
CREATE TABLE `user_footprints` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '足迹ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `action_type` VARCHAR(50) NOT NULL COMMENT '操作类型',
  `target_id` BIGINT DEFAULT NULL COMMENT '目标ID',
  `target_name` VARCHAR(200) DEFAULT NULL COMMENT '目标名称',
  `target_image` VARCHAR(500) DEFAULT NULL COMMENT '目标图片',
  `extra_data` TEXT COMMENT '额外数据（JSON格式）',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_created` (`user_id`, `created_at`),
  KEY `idx_action_type` (`action_type`),
  CONSTRAINT `fk_footprints_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户足迹表';

-- ============================================
-- 13. 系统配置表
-- ============================================
CREATE TABLE `system_configs` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '配置ID',
  `config_key` VARCHAR(100) NOT NULL COMMENT '配置键',
  `config_value` TEXT COMMENT '配置值',
  `description` VARCHAR(500) DEFAULT NULL COMMENT '配置说明',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_config_key` (`config_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';

-- ============================================
-- 插入初始测试数据
-- ============================================

-- ============================================
-- 1. 插入用户测试数据
-- ============================================
INSERT INTO `users` (`openid`, `unionid`, `nickname`, `avatar`, `phone`, `gender`, `email`, `address`, `status`) VALUES
('wx_openid_001', 'wx_unionid_001', '文人雅客', 'https://axuxtl.xyz/wxapp-img/avatar1.jpg', '13800138001', 0, 'user1@example.com', '北京市朝阳区xxx街道xxx号', 1),
('wx_openid_002', 'wx_unionid_002', '诗意人生', 'https://axuxtl.xyz/wxapp-img/avatar2.jpg', '13800138002', 1, 'user2@example.com', '上海市浦东新区xxx路xxx号', 1),
('wx_openid_003', 'wx_unionid_003', '风雅之士', 'https://axuxtl.xyz/wxapp-img/avatar3.jpg', '13800138003', 2, 'user3@example.com', '广州市天河区xxx大道xxx号', 1);

-- ============================================
-- 2. 插入商品分类测试数据
-- ============================================
INSERT INTO `product_categories` (`name`, `icon`, `sort_order`, `status`) VALUES
('李白', 'https://axuxtl.xyz/wxapp-img/category_libai.png', 1, 1),
('苏轼', 'https://axuxtl.xyz/wxapp-img/category_sushi.png', 2, 1),
('杜甫', 'https://axuxtl.xyz/wxapp-img/category_dufu.png', 3, 1),
('欧阳修', 'https://axuxtl.xyz/wxapp-img/category_ouyangxiu.png', 4, 1),
('王维', 'https://axuxtl.xyz/wxapp-img/category_wangwei.png', 5, 1),
('白居易', 'https://axuxtl.xyz/wxapp-img/category_baijuyi.png', 6, 1);

-- ============================================
-- 3. 插入商品标签测试数据
-- ============================================
INSERT INTO `product_tags` (`name`, `color`) VALUES
('热销', '#FFE3CD'),
('新品', '#FFB97D'),
('限量款', '#C58A60'),
('国风', '#D9BDA6'),
('文创', '#8B7355'),
('推荐', '#F5C9A8'),
('旗舰', '#E27B50'),
('运动', '#578AFB');

-- ============================================
-- 4. 插入商品测试数据
-- ============================================
INSERT INTO `products` (`name`, `description`, `price`, `original_price`, `main_image`, `images`, `category_id`, `sales`, `stock`, `is_diy`, `is_hot`, `is_new`, `status`, `sort_order`) VALUES
('青花瓷诗意马克杯', '融合古典诗词与青花瓷纹样，专为文人雅客设计的限量款马克杯，手感温润，适合品茗赏诗。采用景德镇优质陶瓷，釉面光滑细腻，杯身印刻经典诗句，每一处细节都彰显匠心。', 99.00, 129.00, 'https://axuxtl.xyz/wxapp-img/product1.jpg', '["https://axuxtl.xyz/wxapp-img/product1_1.jpg","https://axuxtl.xyz/wxapp-img/product1_2.jpg","https://axuxtl.xyz/wxapp-img/product1_3.jpg"]', 1, 128, 100, 1, 1, 1, 1, 1),
('李白诗词书签礼盒', '精选李白经典诗词，精美书签设计，适合收藏和赠送。每一张书签都印有经典诗句，配以精美的国风插画，是阅读和收藏的绝佳选择。', 38.00, NULL, 'https://axuxtl.xyz/wxapp-img/product2.jpg', '["https://axuxtl.xyz/wxapp-img/product2_1.jpg","https://axuxtl.xyz/wxapp-img/product2_2.jpg"]', 1, 256, 200, 0, 1, 0, 1, 2),
('杜甫主题笔记本', '以杜甫诗词为主题设计的精美笔记本，封面采用传统水墨画风格，内页印有经典诗句。适合记录生活、写诗作画，是文人的必备之物。', 45.00, 55.00, 'https://axuxtl.xyz/wxapp-img/product3.jpg', '["https://axuxtl.xyz/wxapp-img/product3_1.jpg"]', 3, 89, 150, 0, 0, 1, 1, 3),
('苏轼词意茶具套装', '以苏轼词意为灵感设计的茶具套装，包含茶壶、茶杯、茶盘等。采用优质陶瓷制作，工艺精湛，适合品茶赏词，感受古典文化的魅力。', 199.00, 259.00, 'https://axuxtl.xyz/wxapp-img/product4.jpg', '["https://axuxtl.xyz/wxapp-img/product4_1.jpg","https://axuxtl.xyz/wxapp-img/product4_2.jpg"]', 2, 67, 80, 0, 1, 0, 1, 4),
('高端蓝牙耳机', '高品质蓝牙耳机，音质清晰，适合听音乐、通话等场景使用。', 299.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 1, 45, 120, 0, 1, 1, 1, 5),
('智能手表 Pro Max', '功能强大的智能手表，支持健康监测、运动追踪、消息通知等功能。', 999.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 2, 23, 50, 0, 1, 1, 1, 6),
('无线降噪耳机', '主动降噪技术，提供清晰的音质体验，适合各种场景使用。', 499.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 3, 78, 90, 0, 0, 1, 1, 7),
('便携式蓝牙音箱', '小巧便携的蓝牙音箱，音质出色，适合户外活动使用。', 199.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 4, 112, 200, 0, 0, 0, 1, 8),
('Type-C 快充充电宝', '大容量快充充电宝，支持Type-C接口，充电速度快，适合出行使用。', 159.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 5, 234, 300, 0, 1, 0, 1, 9),
('智能家居中控屏', '智能家居控制中心，支持多种智能设备连接和控制。', 899.00, NULL, 'https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg', '["https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg"]', 6, 34, 60, 0, 1, 1, 1, 10);

-- ============================================
-- 5. 插入商品标签关联测试数据
-- ============================================
INSERT INTO `product_tag_relations` (`product_id`, `tag_id`) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5),  -- 青花瓷诗意马克杯：热销、新品、限量款、国风、文创
(2, 1), (2, 5), (2, 6),  -- 李白诗词书签礼盒：热销、文创、推荐
(3, 2), (3, 4), (3, 5),  -- 杜甫主题笔记本：新品、国风、文创
(4, 1), (4, 3), (4, 4),  -- 苏轼词意茶具套装：热销、限量款、国风
(5, 1), (5, 2), (5, 6),  -- 高端蓝牙耳机：热销、新品、推荐
(6, 1), (6, 2), (6, 7),  -- 智能手表 Pro Max：热销、新品、旗舰
(7, 2), (7, 6),  -- 无线降噪耳机：新品、推荐
(8, 6),  -- 便携式蓝牙音箱：推荐
(9, 1), (9, 6),  -- Type-C 快充充电宝：热销、推荐
(10, 1), (10, 2), (10, 7);  -- 智能家居中控屏：热销、新品、旗舰

-- ============================================
-- 6. 插入购物车测试数据
-- ============================================
INSERT INTO `cart` (`user_id`, `product_id`, `quantity`, `diy_design_id`) VALUES
(1, 1, 2, NULL),
(1, 2, 1, NULL),
(2, 3, 1, NULL),
(2, 4, 1, NULL);

-- ============================================
-- 7. 插入DIY设计测试数据
-- ============================================
INSERT INTO `diy_designs` (`user_id`, `name`, `design_data`, `preview_image`, `product_type`, `is_draft`, `status`) VALUES
(1, '我的第一个设计', '{"color":"#FFFFFF","colorIndex":0,"images":[{"id":1,"url":"https://axuxtl.xyz/wxapp-img/DIY.png","x":100,"y":150,"width":200,"height":200,"rotation":0,"scale":1,"opacity":1}],"predefinedPatterns":[]}', 'https://axuxtl.xyz/wxapp-img/diy_preview1.jpg', '马克杯', 0, 1),
(1, '草稿设计', '{"color":"#2C2C2C","colorIndex":1,"images":[],"predefinedPatterns":[]}', NULL, '马克杯', 1, 1),
(2, '个性化定制', '{"color":"#E74C3C","colorIndex":2,"images":[{"id":1,"url":"https://axuxtl.xyz/wxapp-img/名人鉴.png","x":120,"y":160,"width":180,"height":180,"rotation":45,"scale":1.2,"opacity":0.8}],"predefinedPatterns":["https://axuxtl.xyz/wxapp-img/名人鉴.png"]}', 'https://axuxtl.xyz/wxapp-img/diy_preview2.jpg', '马克杯', 0, 1);

-- ============================================
-- 8. 插入诗词创作测试数据
-- ============================================
INSERT INTO `poem_creations` (`user_id`, `title`, `content`, `theme`, `share_image`, `view_count`, `like_count`, `is_public`, `status`) VALUES
(1, '长安月', '长安月明如水照，千里共婵娟。清风徐来兮，诗意满人间。', '长安', 'https://axuxtl.xyz/wxapp-img/poem_share1.jpg', 10, 5, 0, 1),
(1, '江南春', '江南春色满园中，花开时节动京城。小桥流水人家近，诗意盎然在心间。', '江南', 'https://axuxtl.xyz/wxapp-img/poem_share2.jpg', 15, 8, 1, 1),
(2, '西湖韵', '西湖美景三月天，春雨如酒柳如烟。有缘千里来相会，无缘对面不相识。', '西湖', 'https://axuxtl.xyz/wxapp-img/poem_share3.jpg', 8, 3, 1, 1),
(3, '登高望远', '登高望远天地宽，山河壮丽在眼前。诗意人生多美好，与君共赏此美景。', '登高', NULL, 5, 2, 0, 1);

-- ============================================
-- 9. 插入商品收藏测试数据
-- ============================================
INSERT INTO `product_favorites` (`user_id`, `product_id`) VALUES
(1, 1),
(1, 2),
(1, 4),
(2, 1),
(2, 3),
(3, 2);

-- ============================================
-- 10. 插入用户足迹测试数据
-- ============================================
INSERT INTO `user_footprints` (`user_id`, `action_type`, `target_id`, `target_name`, `target_image`, `extra_data`) VALUES
(1, 'view_product', 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', NULL),
(1, 'view_product', 2, '李白诗词书签礼盒', 'https://axuxtl.xyz/wxapp-img/product2.jpg', NULL),
(1, 'create_poem', 1, '《长安月》', 'https://axuxtl.xyz/wxapp-img/poem_share1.jpg', '{"theme":"长安"}'),
(1, 'favorite_product', 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', NULL),
(1, 'add_cart', 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', '{"quantity":2}'),
(2, 'view_product', 3, '杜甫主题笔记本', 'https://axuxtl.xyz/wxapp-img/product3.jpg', NULL),
(2, 'view_product', 4, '苏轼词意茶具套装', 'https://axuxtl.xyz/wxapp-img/product4.jpg', NULL),
(2, 'create_poem', 3, '《西湖韵》', 'https://axuxtl.xyz/wxapp-img/poem_share3.jpg', '{"theme":"西湖"}'),
(2, 'favorite_product', 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', NULL),
(3, 'view_product', 2, '李白诗词书签礼盒', 'https://axuxtl.xyz/wxapp-img/product2.jpg', NULL),
(3, 'favorite_product', 2, '李白诗词书签礼盒', 'https://axuxtl.xyz/wxapp-img/product2.jpg', NULL);

-- ============================================
-- 11. 插入订单测试数据
-- ============================================
INSERT INTO `orders` (`order_no`, `user_id`, `total_amount`, `discount_amount`, `pay_amount`, `status`, `pay_type`, `pay_time`, `receiver_name`, `receiver_phone`, `receiver_address`, `remark`) VALUES
('20240101000001', 1, 198.00, 0.00, 198.00, 1, 1, '2024-01-01 10:05:00', '张三', '13800138001', '北京市朝阳区xxx街道xxx号', '请尽快发货'),
('20240101000002', 1, 99.00, 0.00, 99.00, 2, 1, '2024-01-01 11:00:00', '张三', '13800138001', '北京市朝阳区xxx街道xxx号', NULL),
('20240101000003', 2, 244.00, 15.00, 229.00, 1, 1, '2024-01-01 12:00:00', '李四', '13800138002', '上海市浦东新区xxx路xxx号', '请包装精美'),
('20240101000004', 2, 199.00, 0.00, 199.00, 3, 1, '2024-01-01 09:00:00', '李四', '13800138002', '上海市浦东新区xxx路xxx号', NULL),
('20240101000005', 3, 38.00, 0.00, 38.00, 0, NULL, NULL, '王五', '13800138003', '广州市天河区xxx大道xxx号', NULL);

-- ============================================
-- 12. 插入订单商品测试数据
-- ============================================
INSERT INTO `order_items` (`order_id`, `product_id`, `product_name`, `product_image`, `product_price`, `quantity`, `diy_design_id`, `subtotal`) VALUES
(1, 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', 99.00, 2, NULL, 198.00),
(2, 1, '青花瓷诗意马克杯', 'https://axuxtl.xyz/wxapp-img/product1.jpg', 99.00, 1, NULL, 99.00),
(3, 3, '杜甫主题笔记本', 'https://axuxtl.xyz/wxapp-img/product3.jpg', 45.00, 1, NULL, 45.00),
(3, 4, '苏轼词意茶具套装', 'https://axuxtl.xyz/wxapp-img/product4.jpg', 199.00, 1, NULL, 199.00),
(4, 4, '苏轼词意茶具套装', 'https://axuxtl.xyz/wxapp-img/product4.jpg', 199.00, 1, NULL, 199.00),
(5, 2, '李白诗词书签礼盒', 'https://axuxtl.xyz/wxapp-img/product2.jpg', 38.00, 1, NULL, 38.00);

-- ============================================
-- 13. 插入系统配置测试数据
-- ============================================
INSERT INTO `system_configs` (`config_key`, `config_value`, `description`) VALUES
('app_name', '风雅轩', '应用名称'),
('app_logo', 'https://axuxtl.xyz/wxapp-img/logo.png', '应用Logo'),
('contact_phone', '400-123-4567', '联系电话'),
('contact_email', 'service@fengyaxuan.com', '联系邮箱'),
('service_time', '9:00-18:00', '服务时间'),
('shipping_fee', '10.00', '默认运费'),
('free_shipping_amount', '99.00', '免运费金额'),
('return_days', '7', '退货期限（天）'),
('refund_days', '15', '退款期限（天）'),
('min_order_amount', '0.01', '最小订单金额'),
('max_order_amount', '99999.00', '最大订单金额'),
('points_rate', '100', '积分兑换比例（1元=100积分）'),
('welcome_message', '欢迎来到风雅轩，诗意人生，与您同行！', '欢迎消息'),
('about_us', '风雅轩是一家专注于传统文化创意产品的电商平台，致力于将古典诗词与现代设计相结合，为文人雅客提供高品质的文创产品。', '关于我们'),
('privacy_policy', '我们严格遵守用户隐私保护政策，不会泄露您的个人信息。', '隐私政策'),
('terms_of_service', '请仔细阅读并遵守我们的服务条款。', '服务条款');

-- ============================================
-- 数据库初始化完成
-- ============================================
-- 
-- 说明：
-- 1. 所有表使用 InnoDB 存储引擎，支持事务和外键约束
-- 2. 所有表使用 utf8mb4 字符集，支持 emoji 等特殊字符
-- 3. 外键约束说明：
--    - ON DELETE CASCADE: 删除主表记录时，自动删除关联记录
--    - ON DELETE RESTRICT: 删除主表记录时，如果有关联记录则禁止删除
--    - ON DELETE SET NULL: 删除主表记录时，将关联记录的字段设置为 NULL
-- 4. 测试数据说明：
--    - 用户数据：3个测试用户
--    - 商品分类：6个分类（李白、苏轼、杜甫等）
--    - 商品标签：8个标签（热销、新品、限量款等）
--    - 商品数据：10个测试商品
--    - 订单数据：5个测试订单（包含不同状态）
--    - DIY设计：3个测试设计（包含草稿）
--    - 诗词创作：4个测试诗词
--    - 其他数据：购物车、收藏、足迹、系统配置等
--
-- 使用方式：
-- 1. 确保 MySQL 版本 >= 5.7 或 MySQL >= 8.0
-- 2. 执行此 SQL 文件：
--    mysql -u root -p < data.sql
-- 3. 或者使用 MySQL 客户端工具导入
--
-- 注意事项：
-- 1. 执行前请备份现有数据库（如果存在）
-- 2. 此脚本会删除并重新创建 fengyaxuan 数据库
-- 3. 生产环境使用时，请修改测试数据为真实数据
-- 4. 请根据实际情况修改图片URL和配置信息
--