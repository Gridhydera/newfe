// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
import { useCallback, useEffect, useRef, useState } from "react";
import crmRecords from "../lib/crmRecords.cjs";
import { officesApi } from "../../lib/officesApi";
import { apiRequest } from "../../lib/api";
import { COMMON_TIMEZONES, validateOfficeDraft } from "../lib/orgChartHelpers";

function OfficeEditorRow({ office, peopleCount = 0, states = [], onChange, onRemove, ui }) {
  const coords = office.latitude == null && office.longitude == null
    ? ""
    : `${office.latitude ?? ""}, ${office.longitude ?? ""}`;
  const changeCoordinates = (value) => {
    const [latitude = "", longitude = ""] = value.split(",").map((part) => part.trim());
    onChange({ latitude: latitude || null, longitude: longitude || null });
  };
  return (
    <div className="v4off" onClick={(event) => event.stopPropagation()}>
      <svg className="v4map" viewBox="0 0 120 120" aria-hidden="true">
        <rect width="120" height="120" rx="12" fill="#F3EEDF" />
        <path d="M0 70 C30 60 60 85 120 64" stroke="#E5DCC4" strokeWidth="7" fill="none" />
        <path d="M48 0 L60 120" stroke="#E5DCC4" strokeWidth="5" />
        <circle cx="60" cy="60" r={Math.max(5, Math.min(48, Number(office.geofenceRadiusMetres || 0) / 500 * 48))} fill="rgba(27,94,63,.12)" stroke="#1B5E3F" strokeDasharray="4 3" />
        {office.latitude != null && office.longitude != null && <circle cx="60" cy="60" r="6" fill="#1B5E3F" />}
        <text x="60" y="111" textAnchor="middle" fontSize="7">{office.latitude == null || office.longitude == null ? "No map coordinates" : "Radius schematic · not a map"}</text>
      </svg>
      <div className="v4grid" style={{ flex: "1", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px 16px" }}>
        <div className="fl">
          <label>Office name</label>
          <input className="inp" value={office.name || ""} onChange={(event) => onChange({ name: event.target.value })} />
        </div>
        <div className="fl">
          <label>Address</label>
          <input className="inp" value={office.address || ""} onChange={(event) => onChange({ address: event.target.value })} />
        </div>
        <div className="fl">
          <label>Map pin (lat, long)</label>
          <input className="inp mono" value={coords} placeholder="17.346, 78.552" onChange={(event) => changeCoordinates(event.target.value)} />
        </div>
        <div className="fl">
          <label>Check-in radius · {office.geofenceRadiusMetres} m</label>
          <input type="range" min="50" max="500" step="10" value={Number(office.geofenceRadiusMetres || 150)} onChange={(event) => onChange({ geofenceRadiusMetres: Number(event.target.value) })} />
        </div>
        <div className="fl">
          <label>People</label>
          <b style={{ padding: "7px 0" }}>
            {peopleCount} · default timings in <a href="/admin/reporting-timings/offices" data-v4="reporting-timings:offices" className="v4a" onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui?.activate?.("settings-offices-timings", event) }}>Reporting timings</a>
          </b>
        </div>
        <div className="fl">
          <label>Outside the radius</label>
          <span style={{ display: "flex", gap: "8px", alignItems: "center", paddingTop: "4px" }}>
            <button type="button" className={`v4sw${office.allowOutsideCheckIn ? " on" : ""}`} role="switch" aria-checked={!!office.allowOutsideCheckIn} aria-label="Allow check-in outside the radius" onClick={() => onChange({ allowOutsideCheckIn: !office.allowOutsideCheckIn })} />
            <small>{office.allowOutsideCheckIn ? "Allowed, marked Off site" : "Not allowed"}</small>
          </span>
        </div>
        <div style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px 16px", paddingTop: "6px", borderTop: "1px dashed var(--border)" }}>
          <div className="fl">
            <label>City</label>
            <input className="inp" value={office.city || ""} onChange={(event) => onChange({ city: event.target.value })} />
          </div>
          <div className="fl">
            <label>State</label>
            <select className="inp" aria-label="Office state" value={office.stateId || ""} onChange={(event) => onChange({ stateId: event.target.value || null })}>
              <option value="">Select state</option>
              {states.map((st) => <option key={st.id} value={st.id}>{st.name || st.code}</option>)}
            </select>
          </div>
          <div className="fl">
            <label>Timezone</label>
            <select className="inp" aria-label="Office timezone" value={office.timezone || "Asia/Kolkata"} onChange={(event) => onChange({ timezone: event.target.value })}>
              {COMMON_TIMEZONES.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
              {office.timezone && !COMMON_TIMEZONES.includes(office.timezone) ? <option value={office.timezone}>{office.timezone}</option> : null}
            </select>
          </div>
          <div className="fl">
            <label>Status</label>
            <span style={{ display: "flex", gap: "8px", alignItems: "center", paddingTop: "4px" }}>
              <button type="button" className={`v4sw${office.active !== false ? " on" : ""}`} role="switch" aria-checked={office.active !== false} aria-label="Office active status" onClick={() => onChange({ active: office.active === false })} />
              <small>{office.active !== false ? "Active" : "Inactive"}</small>
            </span>
          </div>
        </div>
      </div>
      <button className="btn sm" type="button" disabled={peopleCount > 0} title={peopleCount > 0 ? "Move assigned people to another office first" : "Remove office"} onClick={onRemove}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>
        Remove
      </button>
    </div>
  );
}

export default function SettingsOfficesScreen({ ui, shell = false , contentOnly = false }) {
  const saveLock = useRef(false);
  const [newOffices, setNewOffices] = useState([]);
  const [offices, setOffices] = useState([]);
  const [states, setStates] = useState([]);
  const [peopleCounts, setPeopleCounts] = useState({});
  const [fieldPolicy, setFieldPolicy] = useState(null);
  const [policyDirty, setPolicyDirty] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsError, setSettingsError] = useState("");
  const [settingsNotice, setSettingsNotice] = useState("");
  const hasSettingsChanges = offices.some((office) => office._dirty) || newOffices.length > 0 || policyDirty;
  const loadSettings = useCallback(async () => {
    setLoadingSettings((prev) => (offices.length ? prev : true));
    setSettingsError("");
    try {
      const [officeRows, policy, employees, statesRes] = await Promise.all([
        officesApi.list(),
        officesApi.getFieldPolicy(),
        officesApi.listEmployees().catch(() => []),
        apiRequest('/masters/states?page=1&pageSize=200').catch(() => ({ data: [] })),
      ]);
      const counts = {};
      for (const emp of employees) {
        if (emp.officeId) counts[emp.officeId] = (counts[emp.officeId] || 0) + 1;
      }
      setStates(Array.isArray(statesRes?.data) ? statesRes.data : []);
      setOffices(officeRows.map((office) => ({ ...office, _dirty: false })));
      setPeopleCounts(counts);
      setFieldPolicy({ ...policy, locationIntervalMinutes: Number(policy?.locationIntervalMinutes || 2) });
      setPolicyDirty(false);
    } catch (error) {
      setSettingsError(error.message || "Could not load office settings.");
    } finally {
      setLoadingSettings(false);
    }
  }, []);

  useEffect(() => { loadSettings(); }, [loadSettings]);

  function updateOffice(officeId, changes) {
    setOffices((rows) => rows.map((office) => office.id === officeId ? { ...office, ...changes, _dirty: true } : office));
    setNewOffices((rows) => rows.map((office) => office.id === officeId ? { ...office, ...changes } : office));
  }

  function removeSavedOffice(office) {
    setSettingsError(""); setSettingsNotice("");
    if (!window.confirm(`Remove ${office.name}? This will only be saved when you select Save changes.`)) return;
    try { setOffices((rows) => crmRecords.stageOfficeRemoval(rows, office.id, peopleCounts[office.id] || 0)); }
    catch (error) { setSettingsError(error.message); }
  }

  async function saveSettings() {
    if (saveLock.current) return;
    try {
      for (const office of [...offices.filter((office) => office._dirty && !office._removed), ...newOffices]) {
        validateOfficeDraft(office);
      }
    } catch (cause) {
      setSettingsError(cause?.message || "Enter an office name and address before saving.");
      return;
    }
    saveLock.current = true;
    setSavingSettings(true);
    setSettingsError("");
    setSettingsNotice("");
    const completedDraftIds = [];
    try {
      for (const office of offices.filter((row) => row._dirty && !row._removed)) {
        const saved = await officesApi.update({
          id: office.id,
          version: office.version,
          name: office.name,
          address: office.address,
          city: office.city || null,
          stateId: office.stateId || null,
          timezone: office.timezone || "Asia/Kolkata",
          active: office.active !== false,
          latitude: office.latitude == null ? null : Number(office.latitude),
          longitude: office.longitude == null ? null : Number(office.longitude),
          geofenceRadiusMetres: Number(office.geofenceRadiusMetres),
          allowOutsideCheckIn: !!office.allowOutsideCheckIn,
        });
        setOffices((rows) => rows.map((row) => row.id === office.id ? { ...saved, _dirty: false } : row));
      }
      for (const office of offices.filter((row) => row._removed)) {
        await officesApi.remove(office.id, office.version);
        setOffices((rows) => rows.filter((row) => row.id !== office.id));
      }
      for (const office of newOffices) {
        await officesApi.create({
          name: office.name,
          address: office.address,
          city: office.city || undefined,
          stateId: office.stateId || undefined,
          timezone: office.timezone || "Asia/Kolkata",
          latitude: office.latitude == null ? null : Number(office.latitude),
          longitude: office.longitude == null ? null : Number(office.longitude),
          geofenceRadiusMetres: Number(office.geofenceRadiusMetres || 150),
          allowOutsideCheckIn: !!office.allowOutsideCheckIn,
          active: office.active !== false,
        });
        completedDraftIds.push(office.id);
      }
      if (policyDirty && fieldPolicy) {
        await officesApi.updateFieldPolicy({
          siteRadiusMetres: Number(fieldPolicy.siteRadiusMetres),
          locationIntervalMinutes: Number(fieldPolicy.locationIntervalMinutes),
          version: fieldPolicy.version,
        });
      }
      setNewOffices([]);
      await loadSettings();
      setSettingsNotice("Office settings saved.");
    } catch (error) {
      const message = error.message || "Could not save office settings.";
      if (completedDraftIds.length) {
        setNewOffices((rows) => rows.filter((office) => !completedDraftIds.includes(office.id)));
      }
      setSettingsError(message);
    } finally {
      saveLock.current = false;
      setSavingSettings(false);
    }
  }

  if (shell) return (
<div
          className={ui.className("settings-offices-166", "wrap")}
          id={"view"}
          data-native-key="settings-offices-166"
        >
          {!contentOnly && (<div className={ui.className("settings-offices-167", "hd")} data-native-key="settings-offices-167">
            <div data-native-key="settings-offices-168">
              <h1 data-native-key="settings-offices-169">
                {ui.heading("settings-offices-170", "Set")}
                <em data-native-key="settings-offices-171">{ui.text("settings-offices-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-offices-173", "sub")}
                data-native-key="settings-offices-173"
              >
                {ui.text(
                  "settings-offices-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>)}
          {!contentOnly && (<nav
            className={ui.className("settings-offices-175", "snav")}
            data-native-key="settings-offices-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-offices-176"
              onClick={(event) => ui.activate("settings-offices-176", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-offices-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-offices-179"
                ></path>
              </svg>
              {ui.text("settings-offices-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-offices-181"
              onClick={(event) => ui.activate("settings-offices-181", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-offices-183"
                ></path>
              </svg>
              {ui.text("settings-offices-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-offices-185"
              onClick={(event) => ui.activate("settings-offices-185", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-offices-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-offices-188"></path>
              </svg>
              {ui.text("settings-offices-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-offices-190"
              onClick={(event) => ui.activate("settings-offices-190", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-offices-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-offices-193"></path>
              </svg>
              {ui.text("settings-offices-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-offices-195"
              onClick={(event) => ui.activate("settings-offices-195", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-offices-197"
                ></path>
              </svg>
              {ui.text("settings-offices-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-offices-199"
              onClick={(event) => ui.activate("settings-offices-199", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-offices-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-offices-202"
                ></path>
              </svg>
              {ui.text("settings-offices-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              className={ui.className("settings-offices-204", "on")}
              data-native-key="settings-offices-204"
              onClick={(event) => ui.activate("settings-offices-204", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-offices-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-offices-207"
                ></path>
              </svg>
              {ui.text("settings-offices-208", "Offices")}
            </a>
          </nav>)}
          <div
            data-v4set={"offices"}
            data-native-key="settings-offices-209"
          >
            <div
              className={ui.className("settings-offices-210", "panel v4p")}
              data-native-key="settings-offices-210"
            >
              <h3
                data-native-key="settings-offices-211"
                onClick={(event) => ui.fold("settings-offices-211", event)}
              >
                {ui.text("settings-offices-212", "Offices")}
              </h3>
              <div
                className={ui.className("settings-offices-213", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-213"
              >
                {ui.text(
                  "settings-offices-214",
                  "Office staff are checked in inside their office’s radius. Field Activity and Attendance use these settings.",
                )}
              </div>
              {settingsError && <p className="native-error" role="alert">{settingsError}</p>}
              {settingsNotice && <p className="note" role="status">{settingsNotice}</p>}
              {loadingSettings ? (
                <div className="native-loading">Loading offices…</div>
              ) : (
                <>
                  {offices.filter((office) => !office._removed).map((office) => (
                    <OfficeEditorRow
                      key={office.id}
                      office={office}
                      peopleCount={peopleCounts[office.id] || 0}
                      states={states}
                      onChange={(changes) => updateOffice(office.id, changes)}
                      onRemove={() => removeSavedOffice(office)}
                      ui={ui}
                    />
                  ))}
                  {newOffices.map((office) => (
                    <OfficeEditorRow
                      key={office.id}
                      office={office}
                      states={states}
                      onChange={(changes) => updateOffice(office.id, changes)}
                      onRemove={() => setNewOffices((rows) => rows.filter((row) => row.id !== office.id))}
                      ui={ui}
                    />
                  ))}
                  {!offices.length && !newOffices.length && <div className="note">No offices have been added.</div>}
                </>
              )}
              <button
                className={ui.className("settings-offices-347", "btn sm")}
                id={"v4offnew"}
                style={{ marginTop: "12px" }}
                type={"button"}
                data-native-key="settings-offices-347"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setSettingsNotice("");
                  setNewOffices((rows) => [...rows, { id: `draft-${Date.now()}`, name: "New office", address: "", latitude: null, longitude: null, geofenceRadiusMetres: 150, allowOutsideCheckIn: false }]);
                }}
              >
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="settings-offices-348"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="settings-offices-349"></path>
                </svg>
                {ui.text("settings-offices-350", "Add an office")}
              </button>
            </div>
            <div
              className={ui.className("settings-offices-351", "v4cols")}
              data-native-key="settings-offices-351"
            >
              <div
                className={ui.className("settings-offices-352", "panel v4p")}
                data-native-key="settings-offices-352"
              >
                <h3
                  data-native-key="settings-offices-353"
                  onClick={(event) => ui.fold("settings-offices-353", event)}
                >
                  {ui.text("settings-offices-354", "Customer visits")}
                </h3>
                <div
                  className={ui.className("settings-offices-355", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-355"
                >
                  {ui.text(
                    "settings-offices-356",
                    "Field staff are “on a visit” inside this distance of a customer’s pin.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-357", "fl")}
                  data-native-key="settings-offices-357"
                >
                  <label data-native-key="settings-offices-358">
                    {ui.text("settings-offices-359", "Customer visit radius")}
                  </label>
                  <span
                    className={ui.className("settings-offices-360", "v4num")}
                    data-native-key="settings-offices-360"
                  >
                    <input
                      className={ui.className("settings-offices-361", "inp")}
                      type={"number"}
                      data-k={"offices.cust"}
                      data-num={"1"}
                      min={"50"}
                      max={"1000"}
                      disabled={!fieldPolicy || savingSettings}
                      data-native-key="settings-offices-361"
                      value={fieldPolicy?.siteRadiusMetres ?? ""}
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) => {
                        setFieldPolicy((policy) => ({ ...policy, siteRadiusMetres: Number(event.target.value) }));
                        setPolicyDirty(true);
                      }}
                    />
                    <small data-native-key="settings-offices-362">
                      {ui.text("settings-offices-363", "metres")}
                    </small>
                  </span>
                </div>
              </div>
              <div
                className={ui.className("settings-offices-364", "panel v4p")}
                data-native-key="settings-offices-364"
              >
                <h3
                  data-native-key="settings-offices-365"
                  onClick={(event) => ui.fold("settings-offices-365", event)}
                >
                  {ui.text("settings-offices-366", "Location while on duty")}
                </h3>
                <div
                  className={ui.className("settings-offices-367", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-367"
                >
                  {ui.text(
                    "settings-offices-368",
                    "Phones send location only between check-in and check-out.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-369", "fl")}
                  data-native-key="settings-offices-369"
                >
                  <label data-native-key="settings-offices-370">
                    {ui.text("settings-offices-371", "How often phones send location")}
                  </label>
                  <select
                    className={ui.className("settings-offices-372", "sel")}
                    data-k={"offices.gps"}
                    data-native-key="settings-offices-372"
                    disabled={!fieldPolicy || savingSettings}
                    value={Number(fieldPolicy?.locationIntervalMinutes || 2)}
                    onClick={(event) => event.stopPropagation()}
                    onChange={(event) => {
                      setFieldPolicy((policy) => ({ ...policy, locationIntervalMinutes: Number(event.target.value) }));
                      setPolicyDirty(true);
                    }}
                  >
                    <option value={1} data-native-key="settings-offices-373">
                      {ui.text("settings-offices-374", "Every 1 min while on duty")}
                    </option>
                    <option value={2} data-native-key="settings-offices-375">
                      {ui.text("settings-offices-376", "Every 2 min while on duty")}
                    </option>
                    <option value={5} data-native-key="settings-offices-377">
                      {ui.text("settings-offices-378", "Every 5 min while on duty")}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div
              className={ui.className("settings-offices-379", "panel v4p")}
              data-native-key="settings-offices-379"
            >
              <h3
                data-native-key="settings-offices-380"
                onClick={(event) => ui.fold("settings-offices-380", event)}
              >
                {ui.text("settings-offices-381", "Change history")}
              </h3>
              <div
                className={ui.className("settings-offices-382", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-382"
              >
                {ui.text("settings-offices-383", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-offices-384", "hist")}
                data-native-key="settings-offices-384"
              >
                <div
                  className={ui.className("settings-offices-385", "hi")}
                  data-native-key="settings-offices-385"
                >
                  <span
                    className={ui.className("settings-offices-386", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-offices-386"
                  >
                    <svg
                      width={"12"}
                      height={"12"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="settings-offices-387"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-offices-388"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-offices-389">
                    {ui.text("settings-offices-391", "Recent changes are recorded in System Activity.")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-offices-395", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-offices-395"
          >
            <span data-native-key="settings-offices-396">
              {savingSettings ? "Saving changes…" : hasSettingsChanges ? "Unsaved changes" : settingsNotice || "All changes saved"}
            </span>
            <span
              className={ui.className("settings-offices-398", "err")}
              id={"v4err"}
              data-native-key="settings-offices-398"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-offices-399"></span>
            <button
              className={ui.className("settings-offices-400", "btn sm")}
              id={"v4disc"}
              disabled={savingSettings || (!hasSettingsChanges && !newOffices.length)}
              type={"button"}
              data-native-key="settings-offices-400"
              onClick={async (event) => {
                event.preventDefault();
                event.stopPropagation();
                setNewOffices([]);
                setSettingsNotice("");
                await loadSettings();
              }}
            >
              {ui.text("settings-offices-401", "Discard")}
            </button>
            <button
              className={ui.className("settings-offices-402", "btn pri sm")}
              id={"v4save"}
              disabled={savingSettings || !hasSettingsChanges}
              type={"button"}
              data-native-key="settings-offices-402"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                saveSettings();
              }}
            >
              {ui.text("settings-offices-403", "Save changes")}
            </button>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="settings-offices">
      <aside className={ui.className("settings-offices-1", "side")} data-native-key="settings-offices-1">
        {ui.text("settings-offices-2", "\n  ")}
        <div className={ui.className("settings-offices-3", "brand")} data-native-key="settings-offices-3">
          <img
            className={ui.className("settings-offices-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-offices-4"
          />
        </div>
        {ui.text("settings-offices-5", "\n  ")}
        <nav
          className={ui.className("settings-offices-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-offices-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-offices-7"
            onClick={(event) => ui.activate("settings-offices-7", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-offices-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-offices-10"></path>
            </svg>
            {ui.text("settings-offices-11", "Today")}
            <span className={ui.className("settings-offices-12", "nw")} data-native-key="settings-offices-12">
              {ui.text("settings-offices-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-offices-14"
            onClick={(event) => ui.activate("settings-offices-14", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-offices-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-offices-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-offices-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-offices-19"></rect>
            </svg>
            {ui.text("settings-offices-20", "Dashboard")}
            <span className={ui.className("settings-offices-21", "nw")} data-native-key="settings-offices-21">
              {ui.text("settings-offices-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-offices-23"
            onClick={(event) => ui.activate("settings-offices-23", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-offices-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-offices-26"></path>
            </svg>
            {ui.text("settings-offices-27", "Tasks")}
            <span
              className={ui.className("settings-offices-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-offices-28"
              onClick={(event) => ui.activate("settings-offices-28", event)}
            >
              {ui.text("settings-offices-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-offices-30"
            onClick={(event) => ui.activate("settings-offices-30", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-offices-32"></path>
            </svg>
            {ui.text("settings-offices-33", "Leads")}
            <span
              className={ui.className("settings-offices-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-offices-34"
              onClick={(event) => ui.activate("settings-offices-34", event)}
            >
              {ui.text("settings-offices-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-offices-36"
            onClick={(event) => ui.activate("settings-offices-36", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-offices-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-offices-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-offices-40"></circle>
            </svg>
            {ui.text("settings-offices-41", "Vendors")}
            <span
              className={ui.className("settings-offices-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-offices-42"
              onClick={(event) => ui.activate("settings-offices-42", event)}
            >
              {ui.text("settings-offices-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-offices-44"
            onClick={(event) => ui.activate("settings-offices-44", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-offices-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-offices-47"></path>
            </svg>
            {ui.text("settings-offices-48", "Inventory")}
            <span className={ui.className("settings-offices-49", "nw")} data-native-key="settings-offices-49">
              {ui.text("settings-offices-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-offices-51"
            onClick={(event) => ui.activate("settings-offices-51", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-offices-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="settings-offices-54"
              ></path>
            </svg>
            {ui.text("settings-offices-55", "People")}
            <span className={ui.className("settings-offices-56", "nw")} data-native-key="settings-offices-56">
              {ui.text("settings-offices-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-offices-58"
            onClick={(event) => ui.activate("settings-offices-58", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-offices-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-offices-61"></path>
            </svg>
            {ui.text("settings-offices-62", "Leave")}
            <span className={ui.className("settings-offices-63", "nw")} data-native-key="settings-offices-63">
              {ui.text("settings-offices-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-offices-65"
            onClick={(event) => ui.activate("settings-offices-65", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-offices-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-offices-68"
              ></path>
            </svg>
            {ui.text("settings-offices-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-offices-70"
            onClick={(event) => ui.activate("settings-offices-70", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-offices-72"
              ></path>
            </svg>
            {ui.text("settings-offices-73", "Announcements")}
            <span className={ui.className("settings-offices-74", "nw")} data-native-key="settings-offices-74">
              {ui.text("settings-offices-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-offices-76"
            onClick={(event) => ui.activate("settings-offices-76", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-offices-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-offices-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-offices-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-offices-81"></rect>
            </svg>
            {ui.text("settings-offices-82", "Reports")}
          </a>
          <h6 data-native-key="settings-offices-83">{ui.text("settings-offices-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-offices-85"
            onClick={(event) => ui.activate("settings-offices-85", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-offices-87"
              ></path>
            </svg>
            {ui.text("settings-offices-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-offices-89"
            onClick={(event) => ui.activate("settings-offices-89", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-offices-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-offices-92"
              ></path>
            </svg>
            {ui.text("settings-offices-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-offices-94"
            onClick={(event) => ui.activate("settings-offices-94", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-offices-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-offices-97"></path>
            </svg>
            {ui.text("settings-offices-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            className={ui.className("settings-offices-99", "on")}
            aria-current={"page"}
            title={"Opens the Offices tab"}
            data-native-key="settings-offices-99"
            onClick={(event) => ui.activate("settings-offices-99", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-offices-101"
              ></path>
            </svg>
            {ui.text("settings-offices-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-offices-103"
            onClick={(event) => ui.activate("settings-offices-103", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-offices-105"></path>
            </svg>
            {ui.text("settings-offices-106", "System activity")}
            <span
              className={ui.className("settings-offices-107", "nw")}
              data-native-key="settings-offices-107"
            >
              {ui.text("settings-offices-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-offices-109"
            onClick={(event) => ui.activate("settings-offices-109", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-offices-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-offices-112"></path>
            </svg>
            {ui.text("settings-offices-113", "Reporting timings")}
            <span
              className={ui.className("settings-offices-114", "nw")}
              data-native-key="settings-offices-114"
            >
              {ui.text("settings-offices-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="settings-offices-116"
            onClick={(event) => ui.activate("settings-offices-116", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-offices-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-offices-119"
              ></path>
            </svg>
            {ui.text("settings-offices-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-offices-121"
            onClick={(event) => ui.activate("settings-offices-121", event)}
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
              data-native-key="settings-offices-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-offices-123"
              ></path>
            </svg>
            {ui.text("settings-offices-124", "Trash")}
            <span
              className={ui.className("settings-offices-125", "nw")}
              data-native-key="settings-offices-125"
            >
              {ui.text("settings-offices-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-offices-127", "\n  ")}
        <div
          className={ui.className("settings-offices-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-offices-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-offices-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-offices-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-offices-131">
            <div
              className={ui.className("settings-offices-132", "ws-name")}
              data-native-key="settings-offices-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-offices-134", "ws-meta")}
              data-native-key="settings-offices-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-offices-136", "\n")}
      </aside>
      {ui.text("settings-offices-137", "\n")}
      <div className={ui.className("settings-offices-138", "main")} data-native-key="settings-offices-138">
        {ui.text("settings-offices-139", "\n  ")}
        <header
          className={ui.className("settings-offices-140", "top")}
          data-native-key="settings-offices-140"
        >
          {ui.text("settings-offices-141", "\n    ")}
          <div
            className={ui.className("settings-offices-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-offices-142"
          >
            {ui.text("settings-offices-143", "Workspace › ")}
            <b data-native-key="settings-offices-144">{ui.text("settings-offices-145", "Settings")}</b>
          </div>
          {ui.text("settings-offices-146", "\n    ")}
          <div
            className={ui.className("settings-offices-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-offices-147"
            onClick={(event) => ui.activate("settings-offices-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-offices-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-offices-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-offices-150"></path>
            </svg>
            {ui.text("settings-offices-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-offices-152", "\n    ")}
          {ui.text("settings-offices-153", "\n    ")}
          <div
            className={ui.className("settings-offices-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-offices-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="settings-offices-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-offices-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-offices-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-offices-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-offices-159">
              <b data-native-key="settings-offices-160">{ui.identity("name")}</b>
              <small data-native-key="settings-offices-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-offices-164", "\n  ")}
        </header>
        {ui.text("settings-offices-165", "\n  ")}
        <div
          className={ui.className("settings-offices-166", "wrap")}
          id={"view"}
          data-native-key="settings-offices-166"
        >
          <div className={ui.className("settings-offices-167", "hd")} data-native-key="settings-offices-167">
            <div data-native-key="settings-offices-168">
              <h1 data-native-key="settings-offices-169">
                {ui.heading("settings-offices-170", "Set")}
                <em data-native-key="settings-offices-171">{ui.text("settings-offices-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-offices-173", "sub")}
                data-native-key="settings-offices-173"
              >
                {ui.text(
                  "settings-offices-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-offices-175", "snav")}
            data-native-key="settings-offices-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-offices-176"
              onClick={(event) => ui.activate("settings-offices-176", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-offices-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-offices-179"
                ></path>
              </svg>
              {ui.text("settings-offices-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-offices-181"
              onClick={(event) => ui.activate("settings-offices-181", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-offices-183"
                ></path>
              </svg>
              {ui.text("settings-offices-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-offices-185"
              onClick={(event) => ui.activate("settings-offices-185", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-offices-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-offices-188"></path>
              </svg>
              {ui.text("settings-offices-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-offices-190"
              onClick={(event) => ui.activate("settings-offices-190", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-offices-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-offices-193"></path>
              </svg>
              {ui.text("settings-offices-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-offices-195"
              onClick={(event) => ui.activate("settings-offices-195", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-offices-197"
                ></path>
              </svg>
              {ui.text("settings-offices-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-offices-199"
              onClick={(event) => ui.activate("settings-offices-199", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-offices-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-offices-202"
                ></path>
              </svg>
              {ui.text("settings-offices-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              className={ui.className("settings-offices-204", "on")}
              data-native-key="settings-offices-204"
              onClick={(event) => ui.activate("settings-offices-204", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-offices-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-offices-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-offices-207"
                ></path>
              </svg>
              {ui.text("settings-offices-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"offices"}
            data-native-key="settings-offices-209"
          >
            <div
              className={ui.className("settings-offices-210", "panel v4p")}
              data-native-key="settings-offices-210"
            >
              <h3
                data-native-key="settings-offices-211"
                onClick={(event) => ui.fold("settings-offices-211", event)}
              >
                {ui.text("settings-offices-212", "Offices")}
              </h3>
              <div
                className={ui.className("settings-offices-213", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-213"
              >
                {ui.text(
                  "settings-offices-214",
                  "Office staff are checked in inside their office’s radius. Field Activity and Attendance use these settings.",
                )}
              </div>
              {settingsError && <p className="native-error" role="alert">{settingsError}</p>}
              {settingsNotice && <p className="note" role="status">{settingsNotice}</p>}
              {loadingSettings ? (
                <div className="native-loading">Loading offices…</div>
              ) : (
                <>
                  {offices.filter((office) => !office._removed).map((office) => (
                    <OfficeEditorRow
                      key={office.id}
                      office={office}
                      peopleCount={peopleCounts[office.id] || 0}
                      states={states}
                      onChange={(changes) => updateOffice(office.id, changes)}
                      onRemove={() => removeSavedOffice(office)}
                      ui={ui}
                    />
                  ))}
                  {newOffices.map((office) => (
                    <OfficeEditorRow
                      key={office.id}
                      office={office}
                      states={states}
                      onChange={(changes) => updateOffice(office.id, changes)}
                      onRemove={() => setNewOffices((rows) => rows.filter((row) => row.id !== office.id))}
                      ui={ui}
                    />
                  ))}
                  {!offices.length && !newOffices.length && <div className="note">No offices have been added.</div>}
                </>
              )}
              <button
                className={ui.className("settings-offices-347", "btn sm")}
                id={"v4offnew"}
                style={{ marginTop: "12px" }}
                type={"button"}
                data-native-key="settings-offices-347"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setSettingsNotice("");
                  setNewOffices((rows) => [...rows, { id: `draft-${Date.now()}`, name: "New office", address: "", latitude: null, longitude: null, geofenceRadiusMetres: 150, allowOutsideCheckIn: false }]);
                }}
              >
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="settings-offices-348"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="settings-offices-349"></path>
                </svg>
                {ui.text("settings-offices-350", "Add an office")}
              </button>
            </div>
            <div
              className={ui.className("settings-offices-351", "v4cols")}
              data-native-key="settings-offices-351"
            >
              <div
                className={ui.className("settings-offices-352", "panel v4p")}
                data-native-key="settings-offices-352"
              >
                <h3
                  data-native-key="settings-offices-353"
                  onClick={(event) => ui.fold("settings-offices-353", event)}
                >
                  {ui.text("settings-offices-354", "Customer visits")}
                </h3>
                <div
                  className={ui.className("settings-offices-355", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-355"
                >
                  {ui.text(
                    "settings-offices-356",
                    "Field staff are “on a visit” inside this distance of a customer’s pin.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-357", "fl")}
                  data-native-key="settings-offices-357"
                >
                  <label data-native-key="settings-offices-358">
                    {ui.text("settings-offices-359", "Customer visit radius")}
                  </label>
                  <span
                    className={ui.className("settings-offices-360", "v4num")}
                    data-native-key="settings-offices-360"
                  >
                    <input
                      className={ui.className("settings-offices-361", "inp")}
                      type={"number"}
                      data-k={"offices.cust"}
                      data-num={"1"}
                      min={"50"}
                      max={"1000"}
                      disabled={!fieldPolicy || savingSettings}
                      data-native-key="settings-offices-361"
                      value={fieldPolicy?.siteRadiusMetres ?? ""}
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) => {
                        setFieldPolicy((policy) => ({ ...policy, siteRadiusMetres: Number(event.target.value) }));
                        setPolicyDirty(true);
                      }}
                    />
                    <small data-native-key="settings-offices-362">
                      {ui.text("settings-offices-363", "metres")}
                    </small>
                  </span>
                </div>
              </div>
              <div
                className={ui.className("settings-offices-364", "panel v4p")}
                data-native-key="settings-offices-364"
              >
                <h3
                  data-native-key="settings-offices-365"
                  onClick={(event) => ui.fold("settings-offices-365", event)}
                >
                  {ui.text("settings-offices-366", "Location while on duty")}
                </h3>
                <div
                  className={ui.className("settings-offices-367", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-367"
                >
                  {ui.text(
                    "settings-offices-368",
                    "Phones send location only between check-in and check-out.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-369", "fl")}
                  data-native-key="settings-offices-369"
                >
                  <label data-native-key="settings-offices-370">
                    {ui.text("settings-offices-371", "How often phones send location")}
                  </label>
                  <select
                    className={ui.className("settings-offices-372", "sel")}
                    data-k={"offices.gps"}
                    data-native-key="settings-offices-372"
                    disabled={!fieldPolicy || savingSettings}
                    value={Number(fieldPolicy?.locationIntervalMinutes || 2)}
                    onClick={(event) => event.stopPropagation()}
                    onChange={(event) => {
                      setFieldPolicy((policy) => ({ ...policy, locationIntervalMinutes: Number(event.target.value) }));
                      setPolicyDirty(true);
                    }}
                  >
                    <option value={1} data-native-key="settings-offices-373">
                      {ui.text("settings-offices-374", "Every 1 min while on duty")}
                    </option>
                    <option value={2} data-native-key="settings-offices-375">
                      {ui.text("settings-offices-376", "Every 2 min while on duty")}
                    </option>
                    <option value={5} data-native-key="settings-offices-377">
                      {ui.text("settings-offices-378", "Every 5 min while on duty")}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div
              className={ui.className("settings-offices-379", "panel v4p")}
              data-native-key="settings-offices-379"
            >
              <h3
                data-native-key="settings-offices-380"
                onClick={(event) => ui.fold("settings-offices-380", event)}
              >
                {ui.text("settings-offices-381", "Change history")}
              </h3>
              <div
                className={ui.className("settings-offices-382", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-382"
              >
                {ui.text("settings-offices-383", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-offices-384", "hist")}
                data-native-key="settings-offices-384"
              >
                <div
                  className={ui.className("settings-offices-385", "hi")}
                  data-native-key="settings-offices-385"
                >
                  <span
                    className={ui.className("settings-offices-386", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-offices-386"
                  >
                    <svg
                      width={"12"}
                      height={"12"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="settings-offices-387"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-offices-388"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-offices-389">
                    {ui.text("settings-offices-391", "Recent changes are recorded in System Activity.")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-offices-395", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-offices-395"
          >
            <span data-native-key="settings-offices-396">
              {savingSettings ? "Saving changes…" : hasSettingsChanges ? "Unsaved changes" : settingsNotice || "All changes saved"}
            </span>
            <span
              className={ui.className("settings-offices-398", "err")}
              id={"v4err"}
              data-native-key="settings-offices-398"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-offices-399"></span>
            <button
              className={ui.className("settings-offices-400", "btn sm")}
              id={"v4disc"}
              disabled={savingSettings || (!hasSettingsChanges && !newOffices.length)}
              type={"button"}
              data-native-key="settings-offices-400"
              onClick={async (event) => {
                event.preventDefault();
                event.stopPropagation();
                setNewOffices([]);
                setSettingsNotice("");
                await loadSettings();
              }}
            >
              {ui.text("settings-offices-401", "Discard")}
            </button>
            <button
              className={ui.className("settings-offices-402", "btn pri sm")}
              id={"v4save"}
              disabled={savingSettings || !hasSettingsChanges}
              type={"button"}
              data-native-key="settings-offices-402"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                saveSettings();
              }}
            >
              {ui.text("settings-offices-403", "Save changes")}
            </button>
          </div>
        </div>
        {ui.text("settings-offices-404", "\n")}
      </div>
      {ui.text("settings-offices-405", "\n")}
      <div
        className={ui.className("settings-offices-406", "toast")}
        id={"toast"}
        data-native-key="settings-offices-406"
      ></div>
      {ui.text("settings-offices-407", "\n\n\n\n")}
    </div>
  );
}
