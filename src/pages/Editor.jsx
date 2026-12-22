import React, { useState } from "react";
import {flushSync} from "react-dom";
import { useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import DateRangeFields, {formatRange} from "../components/DateRangeFields";
import { validateField } from "../utils/validation";
import { sections, labels } from "../data/fields";
// Validate the current section before advancing; backward navigation remains available.
export default function Editor({ data, save }) {
  const [step, S] = useState(() =>
    Number(sessionStorage.getItem("editor-step")) === 3 ? 3 : 0,
  );
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    watch,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: data, mode: "onSubmit", reValidateMode: "onSubmit" });
  function saveDraft(values){save({...data,...values,workDates:formatRange(values.workStart,values.workEnd,values.workCurrent),educationDates:formatRange(values.educationStart,values.educationEnd,values.educationCurrent)});}
  async function move(n) {

    if(n>step+1)return;
    if (n < step || (await trigger([...sections[step][1],...(step===1?["workStart","workEnd"]:step===2?["educationStart","educationEnd"]:[])]))) {
      saveDraft(getValues());
      sessionStorage.setItem("editor-step", n);
      S(n);
    }
  }
  return (
    <main>
      <p className="eyebrow">MAKE IT YOURS</p>
      <h1 className="small">Tell your story.</h1>
      <div className="editor">
        <aside>
          {sections.map(([s], i) => (
            <button
              className={step === i ? "active" : ""}
              disabled={i>step+1}
              onClick={() => move(i)}
              key={s}
            >
              0{i + 1} <span>{s}</span>
            </button>
          ))}
          <p>Your draft is saved when you change steps.</p>
        </aside>
        <form
          onSubmit={handleSubmit((v) => {

            if(step<3){move(step+1);return;}
            flushSync(()=>saveDraft(v));
            nav("/preview");
          })}
        >
          <p className="eyebrow">STEP {step + 1} OF 4</p>
          <h2>{sections[step][0]}</h2>
          {step === 0 && (
            <label className="photoUpload">
              Profile photo (optional)
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (!["image/png", "image/jpeg"].includes(file.type)) {
                    alert("Choose a PNG or JPEG image.");
                    return;
                  }
                  if (file.size > 2000000) {
                    alert("Choose an image smaller than 2 MB.");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => {
                    const image=new Image();
                    image.onload=()=>save({ ...data, ...getValues(), photo: reader.result });
                    image.onerror=()=>alert("This image could not be opened. Choose another JPEG or PNG.");
                    image.src=reader.result;
                  };
                  reader.onerror=()=>alert("Could not read this file. Please try again.");
                  reader.readAsDataURL(file);
                }}
              />
              {data.photo && (
                <img src={data.photo} alt="Profile photo" width="70" />
              )}
            </label>
          )}
          <div className="fields">
            {sections[step][1].filter(k=>!["workDates","educationDates"].includes(k)).map((k) => (
              <TextField
                key={k}
                label={labels[k]}
                type={k === "phone" ? "tel" : "text"}
                fullWidth
                multiline={["objective", "workDescription", "skills"].includes(
                  k,
                )}
                minRows={
                  ["objective", "workDescription", "skills"].includes(k) ? 3 : 1
                }
                {...register(k, {
                  validate: value=>validateField(k,value),
                  setValueAs:value=>typeof value==="string"?value.trim():value,
                  required: [
                    "firstName",
                    "lastName",
                    "email",
                    "skills",
                  ].includes(k)
                    ? "This field is required"
                    : false,
                  pattern:
                    k === "email"
                      ? {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email",
                        }
                      : undefined,
                })}
                error={!!errors[k]}
                helperText={errors[k]?.message}
              />
            ))}
            {(step===1||step===2)&&<DateRangeFields key={step} prefix={step===1?"work":"education"} register={register} watch={watch} getValues={getValues} setValue={setValue} trigger={trigger} errors={errors}/>}
          </div>
          <div className="actions">
            <Button onClick={() => (step ? move(step - 1) : nav("/"))}>
              Back
            </Button>
            {step < 3 ? (
              <Button key="next" type="button" variant="contained" onClick={() => move(step + 1)}>
                Next step →
              </Button>
            ) : (
              <Button key="preview" variant="contained" type="submit">
                Preview resume →
              </Button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}
