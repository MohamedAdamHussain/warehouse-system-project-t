import React from "react";
import { NavLink } from "react-router";
type navigatorItem = {
  link: string;
  text: string;
}
interface CustomNavigatorProps {
  items: navigatorItem[];
}

const CustomNavigator = ({ items }: CustomNavigatorProps) => {
  return (
    <div className="flex justify-around m-2 p-1.5 bg-gray-200 rounded-sm shadow-sm">
        {items?.map((item, index) => {return (<NavLink
        key={index}
        to={item.link}
        className={({ isActive }) =>
          `flex-1 text-center h-full p-1  ${
            isActive ? "bg-gray-50 rounded-sm shadow-sm" : ""
          }`
        }
      >{item.text}</NavLink>)}
        )}
    </div>
  );
};

export default CustomNavigator;
