
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

import {
  Frown,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

function Alert(props) {
  let bgColor = "#F9EBC8";
  let AlertIcon = AlertCircle;

  if (props.severity === "error") {
    bgColor = "#F9C8C8";
    AlertIcon = Frown;
  } else if (props.severity === "warning") {
    bgColor = "#F9D9C8";
    AlertIcon = AlertTriangle;
  } else if (props.severity === "success") {
    bgColor = "#CEF7CD";
    AlertIcon = CheckCircle;
  }

  return (
    <div
      css={css`
        margin: 10px;
        display: flex;
        align-items: center;
        justify-content: start;
        padding-left: 20px;
        width: 650px;
        height: 76px;
        font-family: "Kanit", sans-serif;
        font-weight: 700;
        font-size: 20px;
        color: #444444;
        border-radius: 10px;
        background-color: ${bgColor};
      `}
    >
      <div
        css={css`
          margin-right: 20px;
        `}
      >
        <AlertIcon size={24} />
      </div>

      {props.message}
    </div>
  );
}

export default Alert;
