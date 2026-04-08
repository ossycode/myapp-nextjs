import type { DefaultToastOptions, ToasterProps } from "react-hot-toast";

const baseStyle = {
  borderRadius: "12px",
  padding: "12px 14px",
  fontSize: "14px",
  fontWeight: 500,
  display: "flex",
  alignItems: "center",
  gap: "10px",
  boxShadow:
    "0 10px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.05)",
} satisfies React.CSSProperties;

const successStyle = {
  ...baseStyle,
  background: "#ecfdf5",
  color: "#065f46",
  border: "1px solid #a7f3d0",
};

const errorStyle = {
  ...baseStyle,
  background: "#fef2f2",
  color: "#7f1d1d",
  border: "1px solid #fecaca",
};

const loadingStyle = {
  ...baseStyle,
  background: "#eff6ff",
  color: "#1e3a8a",
  border: "1px solid #bfdbfe",
};

const defaultStyle = {
  ...baseStyle,
  background: "#ffffff",
  color: "#111827",
  border: "1px solid #e5e7eb",
};

const toastOptions = {
  duration: 5000,
  style: defaultStyle,
  iconTheme: {
    primary: "#111827",
    secondary: "#ffffff",
  },

  success: {
    duration: 4000,
    style: successStyle,
    iconTheme: {
      primary: "#065f46",
      secondary: "#ecfdf5",
    },
  },
  error: {
    duration: 6000,
    style: errorStyle,
    iconTheme: {
      primary: "#7f1d1d",
      secondary: "#fef2f2",
    },
  },
  loading: {
    style: loadingStyle,
    iconTheme: {
      primary: "#1e3a8a",
      secondary: "#eff6ff",
    },
  },
} satisfies DefaultToastOptions;

export const toasterConfig: ToasterProps = {
  position: "top-right",
  gutter: 10,
  containerStyle: {
    top: 20,
    right: 20,
    transition: "all 0.2s ease",
  },
  toastOptions,
};
