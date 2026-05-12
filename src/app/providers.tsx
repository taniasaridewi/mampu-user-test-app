"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme } from "antd";
import { SWRConfig } from "swr";
import { fetcher } from "@/lib/api";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: "#475569",
            colorLink: "#475569",
            colorBgBase: "#f8fafc",
            colorBgContainer: "#ffffff",
            colorBgElevated: "#ffffff",
            colorBorder: "#e2e8f0",
            colorBorderSecondary: "#e2e8f0",
            colorText: "#1e293b",
            colorTextSecondary: "#64748b",
            colorTextTertiary: "#94a3b8",
            borderRadius: 8,
            fontFamily: "inherit",
          },
          components: {
            Table: {
              headerBg: "#e5f2ff",
              headerColor: "#183869",
              rowHoverBg: "#f8fafc",
            },
            Card: {
              headerBg: "#f8fafc",
            },
            Tabs: {
              inkBarColor: "#475569",
              itemActiveColor: "#1e293b",
              itemSelectedColor: "#1e293b",
            },
            Tag: {
              defaultBg: "#f1f5f9",
              defaultColor: "#475569",
            },
            Button: {
              defaultBg: "#ffffff",
              defaultColor: "#475569",
              defaultBorderColor: "#cbd5e1",
            },
          },
        }}
      >
        <SWRConfig value={{ fetcher, revalidateOnFocus: false }}>
          {children}
        </SWRConfig>
      </ConfigProvider>
    </AntdRegistry>
  );
}
