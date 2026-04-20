//a text list that keeps each text in a separate line, shows an ellipsis and a tooltip if the text is too long

import { Content,  } from "@patternfly/react-core";
import * as React from "react";
import EllipsisToolTip from "./EllipsisTooltip";
import "./enhanced-text-list.css";

const EnhancedTextList: React.FC<{ textList: string[] }> = ({ textList }) => (
  <Content component="ul" className="nhc-enhanced-text-list__list">
    {textList.map((text, idx) => (
      <EllipsisToolTip content={text} key={idx}>
        <Content component="li" className="nhc-enhanced-text-list__list-item">
          {text}
        </Content>
      </EllipsisToolTip>
    ))}
  </Content>
);

export default EnhancedTextList;
