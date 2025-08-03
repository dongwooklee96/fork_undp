import React from "react";
import axios from "axios";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";

import Layout from "./components/layouts";

import { PhoenixSocketProvider } from "./lib/phoenixSocketContext";

axios.defaults.xsrfHeaderName = "x-csrf-token";

createInertiaApp({
  resolve: async (name) => {
    const page = await import(`./pages/${name}.tsx`);

    // 레이아웃을 사용하지 않을 페이지 목록
    const noLayoutPages = ["auth/login", "auth/register"];

    // 페이지에 명시적으로 layout이 설정되어 있지 않은 경우에만 기본 레이아웃 적용
    if (page.default.layout === undefined) {
      page.default.layout = (page) => <Layout children={page} />;
    }

    return page;
  },
  setup({ App, el, props }) {
    createRoot(el).render(
      <PhoenixSocketProvider>
        <App {...props} />
      </PhoenixSocketProvider>,
    );
  },
});
