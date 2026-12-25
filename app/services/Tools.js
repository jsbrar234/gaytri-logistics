"use client";

import { useState } from "react";
import styles from "./detail.module.css";

export function Volume() {
  const [values, setValues] = useState(["40", "30", "25", "100"]);
  const valid =
    values.every((value) => Number(value) > 0) &&
    Number.isInteger(Number(values[3]));
  const volume =
    values.reduce((total, value) => total * Number(value), 1) / 1000000;
  return (
    <div>
      <div className={styles.fields}>
        {["Length (cm)", "Width (cm)", "Height (cm)", "Cartons"].map(
          (label, i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min={i === 3 ? 1 : 0.01}
                step={i === 3 ? 1 : "any"}
                value={values[i]}
                onChange={(event) =>
                  setValues(
                    values.map((v, n) => (n === i ? event.target.value : v)),
                  )
                }
              />
            </label>
          ),
        )}
      </div>
      <output>
        {valid && Number.isFinite(volume)
          ? "Total packed volume · " +
            (volume < 0.001
              ? "< 0.001"
              : volume.toLocaleString("en-IN", { maximumFractionDigits: 3 })) +
            " m³"
          : "Enter positive dimensions and a whole number of cartons."}
      </output>
    </div>
  );
}

export function Checklist({ items }) {
  const [checked, setChecked] = useState([]);
  return (
    <div className={styles.checklist}>
      {items.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={checked.includes(item)}
            onChange={(event) =>
              setChecked(
                event.target.checked
                  ? [...checked, item]
                  : checked.filter((x) => x !== item),
              )
            }
          />
          {item}
        </label>
      ))}
      <output>
        {checked.length} of {items.length} checks completed
      </output>
    </div>
  );
}
