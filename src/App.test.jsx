import React from "react";
import {
  render,
  screen,
  cleanup,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import { afterEach, test, expect, vi } from "vitest";
import { App } from "./App";
import { Resume } from "./components/Resume";
import { BrowserRouter } from "react-router-dom";
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  history.replaceState({}, "", "/");
});
function page(path = "/") {
  history.replaceState({}, "", path);
  return render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );
}
test("offers four usable templates", () => {
  page();
  expect(screen.getAllByRole("link", { name: /Use .* template/ })).toHaveLength(
    4,
  );
});
test("requires personal details and checks email", async () => {
  page("/edit");
  fireEvent.click(screen.getByRole("button", { name: /Next step/ }));
  expect(await screen.findAllByText("This field is required")).toHaveLength(3);
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "invalid" },
  });
  fireEvent.click(screen.getByRole("button",{name:/Next step/}));
  expect(await screen.findByText("Enter a valid email")).toBeInTheDocument();
});
test("persists draft when progressing", async () => {
  page("/edit");
  for (const [label, value] of [
    ["First name", "Alex"],
    ["Last name", "Morgan"],
    ["Email", "alex@example.com"],
  ])
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fireEvent.click(screen.getByRole("button", { name: /Next step/ }));
  await waitFor(() =>
    expect(screen.getByLabelText("Job title")).toBeInTheDocument(),
  );
  expect(JSON.parse(localStorage.getItem("resume-draft")).firstName).toBe(
    "Alex",
  );
});
test("renders selected style, content and photo", () => {
  render(
    <Resume
      template={2}
      data={{
        firstName: "Alex",
        lastName: "Morgan",
        skills: "React",
        photo: "data:image/png;base64,a",
      }}
    />,
  );
  expect(
    screen.getByRole("heading", { name: "Alex Morgan" }),
  ).toBeInTheDocument();
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.getByAltText("Profile")).toBeInTheDocument();
  expect(document.querySelector(".t2")).toBeTruthy();
});
test("about page explains browser storage", () => {
  page("/about");
  expect(
    screen.getByText(/Your draft stays in this browser/),
  ).toBeInTheDocument();
});

test("success modal announces download and can be dismissed", async () => {
  const { default: SuccessDialog } = await import("./components/SuccessDialog");
  const close = vi.fn();
  render(<SuccessDialog open onClose={close} />);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText("Your resume is ready!")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
  expect(close).toHaveBeenCalledOnce();
});

test('rejects an excessively long phone and blocks progression',async()=>{
 page('/edit');
 for(const[label,value]of [['First name','Alex'],['Last name','Morgan'],['Email','alex@example.com'],['Phone','123456789012345678901234567890']])fireEvent.change(screen.getByLabelText(label),{target:{value}});
 fireEvent.click(screen.getByRole('button',{name:/Next step/}));
 expect(await screen.findByText(/Enter a phone number with 7–15 digits/)).toBeInTheDocument();
 expect(screen.queryByLabelText('Job title')).not.toBeInTheDocument();
 fireEvent.change(screen.getByLabelText('Phone'),{target:{value:'+91 98765 43210'}});
 fireEvent.click(screen.getByRole('button',{name:/Next step/}));
 await waitFor(()=>expect(screen.getByLabelText('Job title')).toBeInTheDocument());
});

test('employment date range rejects reversed dates and supports current employment',async()=>{
 page('/edit');for(const[label,value]of [['First name','Alex'],['Last name','Morgan'],['Email','alex@example.com']])fireEvent.change(screen.getByLabelText(label),{target:{value}});
 fireEvent.click(screen.getByRole('button',{name:/Next step/}));await screen.findByLabelText('Job title');
 fireEvent.change(screen.getByLabelText('Start month'),{target:{value:'2024-06'}});fireEvent.change(screen.getByLabelText('End month'),{target:{value:'2023-06'}});
 fireEvent.click(screen.getByRole('button',{name:/Next step/}));expect(await screen.findByText('End month must be on or after start month')).toBeInTheDocument();
 fireEvent.click(screen.getByLabelText('I currently work here'));fireEvent.click(screen.getByRole('button',{name:/Next step/}));await screen.findByLabelText('School / university');expect(JSON.parse(localStorage.getItem('resume-draft')).workDates).toBe('Jun 2024 – Present');
 fireEvent.change(screen.getByLabelText('Start month'),{target:{value:'2022-08'}});fireEvent.change(screen.getByLabelText('End month'),{target:{value:'2021-08'}});fireEvent.click(screen.getByRole('button',{name:/Next step/}));expect(await screen.findByText('End month must be on or after start month')).toBeInTheDocument();
});

test('cannot skip unvisited steps and rejects whitespace names',async()=>{
 page('/edit');expect(screen.getByRole('button',{name:/Key skills/})).toBeDisabled();fireEvent.change(screen.getByLabelText('First name'),{target:{value:'   '}});fireEvent.click(screen.getByRole('button',{name:/Next step/}));expect((await screen.findAllByText('This field is required')).length).toBeGreaterThan(0);
});
