// Selected demos from vercel-labs/ui, apps/docs/app/sink/tiles/forms.tsx (Apache-2.0).
import { useState } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import {
  ArmchairIcon, BedIcon, CheckIcon, CircleNotchIcon, MinusIcon, MoonIcon,
  PlusIcon, SeatIcon,
} from "@phosphor-icons/react"
import { Button } from "@ui-sdk/react/button"
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { Textarea } from "@ui-sdk/react/textarea"

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

function Spinner({ size = 16 }: { size?: number }) {
  return (
    <CircleNotchIcon
      className="fm-spin"
      size={size}
      weight="bold"
      aria-hidden
    />
  )
}

type Option = { value: string; label: string }

function AlertGroup({
  title,
  items,
  initial,
}: {
  title: string
  items: Option[]
  initial: string[]
}) {
  const [value, setValue] = useState(initial)
  return (
    <CheckboxGroup
      aria-label={title}
      value={value}
      onValueChange={setValue}
      allValues={items.map((item) => item.value)}
      className="fm-al-group"
    >
      <label className="fm-al-parent">
        <Checkbox parent className="fm-box">
          <CheckboxIndicator
            className="fm-box-mark"
            render={(props, state) => (
              <span {...props}>
                {state.indeterminate ? (
                  <MinusIcon size={14} weight="bold" />
                ) : (
                  <CheckIcon size={14} weight="bold" />
                )}
              </span>
            )}
          />
        </Checkbox>
        <span className="fm-al-title">{title}</span>
        <span className="fm-al-count">
          {value.length} of {items.length}
        </span>
      </label>
      <div className="fm-al-children">
        {items.map((item) => (
          <label key={item.value} className="fm-al-row">
            <Checkbox value={item.value} className="fm-box">
              <CheckboxIndicator className="fm-box-mark">
                <CheckIcon size={14} weight="bold" />
              </CheckboxIndicator>
            </Checkbox>
            {item.label}
          </label>
        ))}
      </div>
    </CheckboxGroup>
  )
}

function Alerts() {
  const [quiet, setQuiet] = useState(true)
  const [saved, setSaved] = useState(false)
  return (
    <div className="fm-alerts">
      <div className="fm-alerts-head">
        <p className="fm-alerts-title">Notifications</p>
        <p className="fm-alerts-sub">Sent to your phone and inbox</p>
      </div>
      <AlertGroup
        title="Trip updates"
        initial={["gate", "delay", "boarding"]}
        items={[
          { value: "gate", label: "Gate changes" },
          { value: "delay", label: "Delays over 30 min" },
          { value: "boarding", label: "Boarding calls" },
          { value: "belt", label: "Baggage belt" },
        ]}
      />
      <AlertGroup
        title="Price drops"
        initial={[]}
        items={[
          { value: "routes", label: "Watched routes" },
          { value: "stays", label: "Hotels on your list" },
        ]}
      />
      <label className="fm-quiet">
        <span className="fm-quiet-text">
          <span>Quiet hours</span>
          <span className="fm-quiet-detail">Hold alerts 10 pm – 7 am</span>
        </span>
        <Switch
          checked={quiet}
          onCheckedChange={(next) => {
            setQuiet(next)
            setSaved(false)
          }}
          className="fm-sq-switch"
        >
          <SwitchThumb className="fm-sq-thumb">
            <MoonIcon size={14} weight="fill" aria-hidden />
          </SwitchThumb>
        </Switch>
      </label>
      <Button
        className="b-btn fm-alerts-save"
        data-variant="primary"
        onClick={async () => {
          await wait(900)
          setSaved(true)
        }}
      >
        {(state) =>
          state.pending ? (
            <>
              <Spinner size={14} /> Saving
            </>
          ) : saved ? (
            <>
              <CheckIcon size={14} weight="bold" aria-hidden /> Preferences
              saved
            </>
          ) : (
            "Save preferences"
          )
        }
      </Button>
    </div>
  )
}

const cabins = [
  { value: "economy", label: "Economy", price: "$412", icon: SeatIcon },
  { value: "premium", label: "Premium", price: "$689", icon: ArmchairIcon },
  { value: "business", label: "Business", price: "$1,940", icon: BedIcon },
]

function Cabin() {
  return (
    <RadioGroup defaultValue="premium" aria-label="Cabin" className="fm-cabins">
      {cabins.map(({ value, label, price, icon: Icon }) => (
        <label key={value} className="fm-cabin">
          <span className="fm-cabin-top">
            <Icon size={16} weight="fill" aria-hidden />
            <Radio value={value} className="fm-dot">
              <RadioIndicator className="fm-dot-in" />
            </Radio>
          </span>
          <span className="fm-cabin-name">{label}</span>
          <span className="fm-cabin-price">{price}</span>
        </label>
      ))}
    </RadioGroup>
  )
}

const requestChips = ["Late check-in", "Quiet room", "Extra pillows"]

function Requests() {
  const [note, setNote] = useState("Arriving on the 23:40 train from Milan.")
  return (
    <Field name="requests" className="fm-req">
      <div className="fm-field-head">
        <FieldLabel className="b-label">Special requests</FieldLabel>
        <FieldDescription
          className="fm-req-count"
          data-full={note.length >= 180 || undefined}
        >
          {note.length}/200
        </FieldDescription>
      </div>
      <Textarea
        value={note}
        onValueChange={setNote}
        maxLength={200}
        autoResize
        placeholder="Anything that helps the hotel prepare"
        className="b-input fm-req-area"
      />
      <div className="fm-req-chips">
        {requestChips.map((chip) => {
          const added = note.includes(chip)
          return (
            <button
              key={chip}
              type="button"
              className="fm-chip"
              disabled={added}
              onClick={() =>
                setNote((current) =>
                  `${current.trim()} ${chip}.`.trim().slice(0, 200)
                )
              }
            >
              {added ? (
                <CheckIcon size={14} weight="bold" aria-hidden />
              ) : (
                <PlusIcon size={14} weight="bold" aria-hidden />
              )}
              {chip}
            </button>
          )
        })}
      </div>
    </Field>
  )
}

const examples = { "forms-alerts": Alerts, "forms-cabin": Cabin, "forms-requests": Requests }

export function mount(host: HTMLElement) {
  const id = host.closest<HTMLElement>("[data-variant-id]")!.dataset.variantId as keyof typeof examples
  const Example = examples[id]
  const root = createRoot(host)
  flushSync(() => root.render(<div className="sink-stage"><Example /></div>))
}
