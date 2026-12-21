import * as React from "react";

const DividerWithText = ({ title }) => {
  return (
    <div className="flex items-center my-4">
      <div className="flex-grow mr-2 border-t border-border"></div>
      <span className="text-muted-foreground">
        { title }
      </span>
      <div className="flex-grow ml-2 border-t border-border"></div>
    </div>
    )
}
export default DividerWithText;