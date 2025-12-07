# 数据库迁移说明

## 重要提示

由于我们修改了数据库结构：
- 从 `parents` 表移除了 `relation` 字段
- 在 `student_parent` 表中添加了 `relation` 字段

**如果数据库中已有数据，需要手动迁移！**

## 迁移选项

### 选项 1: 自动更新（仅适用于开发环境，无重要数据）

如果你的数据库是开发环境，没有重要数据，可以直接启动应用：

```bash
mvn spring-boot:run
```

Hibernate 会自动：
- 在 `student_parent` 表中添加 `relation` 字段
- 从 `parents` 表中删除 `relation` 字段
- 添加新的索引和唯一约束

**警告：** 这会丢失 `parents` 表中的 `relation` 数据！

### 选项 2: 手动迁移（生产环境或需要保留数据）

1. **备份数据库**
   ```bash
   pg_dump -U postgres -d uni_grade > backup_before_migration.sql
   ```

2. **执行迁移脚本**
   ```bash
   psql -U postgres -d uni_grade -f database_migration.sql
   ```

3. **验证迁移**
   - 检查 `student_parent` 表是否有 `relation` 字段
   - 检查 `parents` 表是否已移除 `relation` 字段
   - 检查数据是否正确迁移

4. **启动应用**
   ```bash
   mvn spring-boot:run
   ```

## 数据迁移策略

由于 `relation` 字段从 `parents` 表移到 `student_parent` 表，迁移策略取决于你的业务逻辑：

### 情况 1: 如果 `student_parent` 表中已有记录
- 这些记录的 `relation` 字段目前是 NULL
- 你需要根据业务逻辑决定如何填充这些值
- 可能需要手动更新每条记录

### 情况 2: 如果 `student_parent` 表中没有记录
- 迁移脚本只需要添加 `relation` 字段
- 新创建的学生-家长关联会包含 `relation` 信息

### 情况 3: 如果 `parents` 表中有 `relation` 数据需要保留
- 你需要决定如何将这些数据迁移到 `student_parent` 表
- 注意：一个家长可能对应多个学生，每个学生的关系可能不同
- 可能需要业务人员协助确定每个学生-家长关系的正确 `relation` 值

## 迁移后的验证

执行以下 SQL 验证迁移是否成功：

```sql
-- 检查 student_parent 表是否有 relation 字段
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'student_parent' AND column_name = 'relation';

-- 检查 parents 表是否已移除 relation 字段
SELECT column_name 
FROM information_schema.columns 
WHERE table_name = 'parents' AND column_name = 'relation';
-- 应该返回空结果

-- 检查索引
SELECT indexname 
FROM pg_indexes 
WHERE tablename = 'student_parent';
```

## 回滚方案

如果需要回滚，可以执行：

```sql
-- 恢复 parents 表的 relation 字段
ALTER TABLE parents ADD COLUMN relation VARCHAR(255);

-- 从 student_parent 表迁移数据回 parents 表（需要根据实际情况调整）
-- UPDATE parents p
-- SET relation = (
--     SELECT relation 
--     FROM student_parent sp 
--     WHERE sp.parent_id = p.parent_id 
--     LIMIT 1
-- );

-- 删除 student_parent 表的 relation 字段
ALTER TABLE student_parent DROP COLUMN IF EXISTS relation;
```

## 注意事项

1. **生产环境**：务必先备份数据库
2. **测试环境**：先在测试环境验证迁移脚本
3. **数据完整性**：确保迁移后数据的一致性
4. **业务逻辑**：确认新的数据结构符合业务需求

