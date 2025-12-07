# 学生成绩册管理系统

基于 REST API 的数据库应用系统，使用 Java Spring Boot 作为服务器端，React 作为客户端。

## 技术栈

### 服务器端
- Java 17
- Spring Boot 3.2.0
- Hibernate 7.1.0
- PostgreSQL
- Swagger UI (SpringDoc OpenAPI)

### 客户端
- React 18
- Vite 5
- Axios

## 项目结构

```
edu_journal/
├── src/main/java/org/example/
│   ├── domain/          # 实体类（数据库映射）
│   ├── dto/             # 数据传输对象（API 接口）
│   ├── repository/      # Spring Data JPA 仓库
│   ├── service/         # 业务逻辑层
│   ├── controller/      # REST 控制器
│   ├── config/          # 配置类（CORS、Swagger）
│   └── EduJournalApplication.java  # Spring Boot 主类
├── src/main/resources/
│   └── application.properties  # Spring Boot 配置
└── client/              # React 客户端
    ├── src/
    │   ├── components/  # React 组件
    │   ├── api/         # API 客户端
    │   └── App.jsx      # 主应用组件
    └── package.json
```

## 数据库配置

确保 PostgreSQL 数据库已安装并运行，数据库名称为 `uni_grade`。

在 `src/main/resources/application.properties` 中配置数据库连接：

```properties
spring.datasource.url=jdbc:postgresql://127.0.0.1:5432/uni_grade
spring.datasource.username=postgres
spring.datasource.password=123456
```

## 运行服务器端

1. 确保已安装 Java 17 和 Maven
2. 在项目根目录运行：

```bash
mvn spring-boot:run
```

或者：

```bash
mvn clean package
java -jar target/edu_journal-1.0-SNAPSHOT.jar
```

服务器将在 `http://localhost:8080` 启动

## 访问 Swagger UI

启动服务器后，访问：
- Swagger UI: http://localhost:8080/swagger-ui.html
- API 文档: http://localhost:8080/api-docs

## 运行客户端

1. 进入客户端目录：

```bash
cd client
```

2. 安装依赖：

```bash
npm install
```

3. 启动开发服务器：

```bash
npm run dev
```

客户端将在 `http://localhost:3000` 启动

## API 端点

### 学生管理
- `GET /api/students` - 获取所有学生
- `GET /api/students/{id}` - 获取指定学生
- `GET /api/students/search?term={term}` - 搜索学生
- `POST /api/students` - 创建学生
- `PUT /api/students/{id}` - 更新学生
- `DELETE /api/students/{id}` - 删除学生

### 科目管理
- `GET /api/subjects` - 获取所有科目
- `GET /api/subjects/{id}` - 获取指定科目
- `GET /api/subjects/search?term={term}` - 搜索科目
- `POST /api/subjects` - 创建科目
- `PUT /api/subjects/{id}` - 更新科目
- `DELETE /api/subjects/{id}` - 删除科目

### 班级管理
- `GET /api/classes` - 获取所有班级
- `GET /api/classes/{id}` - 获取指定班级
- `POST /api/classes` - 创建班级

### 家长管理
- `GET /api/parents` - 获取所有家长
- `GET /api/parents/{id}` - 获取指定家长
- `POST /api/parents` - 创建家长

### 学生注册
- `GET /api/enrollments` - 获取所有注册
- `POST /api/enrollments` - 注册学生到班级

### 成绩管理
- `GET /api/assessments` - 获取所有成绩
- `GET /api/assessments/{id}` - 获取指定成绩
- `POST /api/assessments` - 创建成绩
- `PUT /api/assessments/{id}` - 更新成绩

### 成绩类型
- `GET /api/assessment-types` - 获取所有成绩类型
- `GET /api/assessment-types/{id}` - 获取指定成绩类型

## 功能特性

1. ✅ REST API 服务器端（Java Spring Boot）
2. ✅ REST API 客户端（React）
3. ✅ Swagger UI 交互式文档
4. ✅ JSON 数据交换
5. ✅ 不同编程语言（Java + JavaScript）
6. ✅ 完整的 CRUD 操作
7. ✅ 搜索功能
8. ✅ 用户友好的 Web 界面

## 注意事项

1. 确保 PostgreSQL 数据库已创建并运行
2. 数据库表将通过 Hibernate 自动创建（`spring.jpa.hibernate.ddl-auto=update`）
3. 如果数据库中没有成绩类型数据，需要先手动添加 `assessment_types` 表的数据
4. 客户端需要服务器端运行才能正常工作

## 开发说明

- 服务器端使用 Spring Boot 的自动配置，无需额外配置
- 客户端使用 Vite 作为构建工具，支持热重载
- CORS 已配置，允许跨域请求
- 所有 API 响应使用 JSON 格式

