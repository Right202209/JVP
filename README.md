# JVP Demo

Monorepo: Java Spring Boot 后端 + Vue3 + TypeScript + Pinia + Vite 前端。

## 结构

```
JVP/
├── backend/                 # Spring Boot 3 (Java 17)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/demo/
│       │   ├── DemoApplication.java
│       │   ├── config/CorsConfig.java
│       │   ├── controller/UserController.java
│       │   ├── service/UserService.java
│       │   ├── entity/User.java
│       │   └── dto/Result.java
│       └── resources/application.yml
└── frontend/                # Vue3 + TS + Pinia + Vite
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    └── src/
        ├── main.ts / App.vue / env.d.ts
        ├── router/          # vue-router
        ├── stores/          # Pinia
        ├── api/             # axios 封装
        ├── types/           # 共享 TS 类型
        └── views/           # 页面
```

## 启动

后端：
```bash
cd backend
mvn spring-boot:run          # http://localhost:8080
```

前端：
```bash
cd frontend
npm install
npm run dev                  # http://localhost:5173
```

Vite dev server 已配置 `/api` 代理到后端 `8080`，同时后端也开了 CORS。

## 主要接口

- `GET    /api/users`        列出
- `GET    /api/users/{id}`   详情
- `POST   /api/users`        创建
- `PUT    /api/users/{id}`   更新
- `DELETE /api/users/{id}`   删除

统一返回体 `{ code, message, data }`。
