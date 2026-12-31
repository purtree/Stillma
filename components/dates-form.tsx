"use client";

import type { ReactNode } from "react";

export function DatesForm({action,children}: {action:string;children:ReactNode}) {
  return <form id="move-in" className="dates-bar" action={action} method="get" onSubmit={event => {
    event.preventDefault();
    // A fragment lets the detail page prefill the enquiry without logging these choices on the server.
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value,key) => params.set(key, String(value)));
    window.location.assign(action + "?" + params.toString());
  }}>{children}</form>;
}
