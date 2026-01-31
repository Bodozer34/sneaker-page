import React from "react";

const items = [
  {
    url: "/",
    title: "Collections",
  },
  {
    url: "/",
    title: "Men",
  },
  {
    url: "/",
    title: "Women",
  },
  {
    url: "/",
    title: "About",
  },
  {
    url: "/",
    title: "Contact",
  },
];
function NavItems() {
  return (
    <div className="hidden lg:block">
      <ul className="flex gap-4 ">
        {items.map((item, index) => {
          return (
            <li key={index}>
              <a className="text-Dark-grayish-blue text-sm" href={item.url}>{item.title}</a>
            </li>
           
          );
        })}
       
        
      </ul>
    </div>
  );
}

export default NavItems;
