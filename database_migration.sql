-- 数据库迁移脚本
-- 将 relation 字段从 parents 表迁移到 student_parent 表
-- 
-- 注意：此脚本假设：
-- 1. parents 表中有 relation 字段
-- 2. student_parent 表已存在但可能没有 relation 字段
-- 3. 如果 student_parent 表中已有记录，需要根据业务逻辑决定如何处理

-- ============================================
-- 步骤 1: 如果 student_parent 表还没有 relation 字段，先添加它
-- ============================================
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'student_parent' 
        AND column_name = 'relation'
    ) THEN
        ALTER TABLE student_parent ADD COLUMN relation VARCHAR(255);
        RAISE NOTICE 'Added relation column to student_parent table';
    ELSE
        RAISE NOTICE 'relation column already exists in student_parent table';
    END IF;
END $$;

-- ============================================
-- 步骤 2: 迁移数据（如果有现有的 student_parent 记录）
-- 
-- 注意：这个迁移策略假设：
-- - 如果 student_parent 表中已有记录，它们的 relation 字段目前是 NULL
-- - 我们需要从 parents 表中获取 relation 值
-- 
-- 但是，这个假设有问题：一个家长可能对应多个学生，每个学生的关系可能不同
-- 所以这个迁移只能作为参考，实际需要根据业务数据情况调整
-- ============================================

-- 示例：如果有 student_parent 记录且 relation 为 NULL，
-- 并且 parents 表中有对应的 relation 值，可以这样迁移：
-- UPDATE student_parent sp
-- SET relation = p.relation
-- FROM parents p
-- WHERE sp.parent_id = p.parent_id
--   AND sp.relation IS NULL
--   AND p.relation IS NOT NULL;

-- ============================================
-- 步骤 3: 删除 parents 表中的 relation 字段
-- 
-- 警告：这会删除 parents 表中的 relation 数据！
-- 只有在确认数据已迁移或不需要保留时才执行
-- ============================================
-- 取消注释下面的语句来删除 parents 表中的 relation 字段
-- ALTER TABLE parents DROP COLUMN IF EXISTS relation;

-- ============================================
-- 步骤 4: 添加索引（如果还没有）
-- ============================================
CREATE INDEX IF NOT EXISTS idx_student_parent_student ON student_parent(student_id);
CREATE INDEX IF NOT EXISTS idx_student_parent_parent ON student_parent(parent_id);

-- ============================================
-- 步骤 5: 添加唯一约束（如果还没有）
-- ============================================
-- Enrollment 表的唯一约束
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'enrollments_student_id_class_id_key'
    ) THEN
        ALTER TABLE enrollments 
        ADD CONSTRAINT enrollments_student_id_class_id_key 
        UNIQUE (student_id, class_id);
        RAISE NOTICE 'Added unique constraint to enrollments table';
    END IF;
END $$;

-- ClassRoom 表的唯一约束
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'classes_grade_letter_academic_year_key'
    ) THEN
        ALTER TABLE classes 
        ADD CONSTRAINT classes_grade_letter_academic_year_key 
        UNIQUE (grade, letter, academic_year);
        RAISE NOTICE 'Added unique constraint to classes table';
    END IF;
END $$;

-- ============================================
-- 验证
-- ============================================
SELECT 
    'Migration completed. Current schema:' as status,
    EXISTS(SELECT 1 FROM information_schema.columns WHERE table_name = 'student_parent' AND column_name = 'relation') as student_parent_has_relation,
    EXISTS(SELECT 1 FROM information_schema.columns WHERE table_name = 'parents' AND column_name = 'relation') as parents_has_relation;

