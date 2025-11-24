import { useEffect } from "react";
import TalentItem from "./TalentItem";

export default function REQSection({
  index,
  reqData,
  clientReqs,
  onChange,
  onRemove,
  readonly,
  errors,
  poType,
}) {
  useEffect(() => {
    if (!reqData.talents) {
      onChange({ ...reqData, talents: [] });
    }
  }, []);

   const handleReqChange = (e) => {
    const value = e.target.value;
    const selected = reqOptions.find((r) => r.id === value);

    const newTalentList = (selected?.talents || []).map((t) => ({
      id: t.id,
      name: t.name,
      selected: false,
      detail: ""
    }));

    onChange({
      ...reqData,
      reqId: value,
      talents: newTalentList
    });
  };

   function toggleTalent (talentId, isChecked){
    const updated = (reqData.talents || []).map((t) =>
      t.id === talentId ? { ...t, selected: isChecked } : t
    );

    onChange({ ...reqData, talents: updated });
  };

  function updateTalentDetail(tid, field, val) {
    const newTalents = (reqData.talents || []).map((t) =>
      t.id === tid ? { ...t, [field]: val } : t
    );
    onChange({ ...reqData, talents: newTalents });
  }

  const availableReqs = clientReqs || [];

  return (
    <div className="card p-3 mb-3 shadow-sm">
     
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="m-0">REQ {index + 1}</h6>

        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={onRemove}
        >
          Remove
        </button>
      </div>

    
      <div className="row gy-3">
        <div className="col-md-4">
          <label className="form-label text-secondary">
            Job Title / REQ Name <span className="text-danger">*</span>
          </label>
          {!readonly ? (
            <select
              className="form-select po-select"
              value={reqData.reqId}
              onChange={handleReqChange}
            >
              <option value="" disabled>
                Select REQ
              </option>
              {availableReqs.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          ) : (
            <div className="readonly-field">
              {availableReqs.find((r) => r.id === reqData.reqId)?.title || "-"}
            </div>
          )}

          {errors[`req-${index}`] && (
            <div className="error text-danger"> {errors[`req-${index}`]}</div>
          )}
        </div>

        <div className="col-md-4">
          <label className="form-label text-secondary">
            Job ID <span className="text-danger">*</span>
          </label>

          <input
            type="text"
            disabled
            className="form-control po-select"
            placeholder="Enter Job ID"
            value={reqData.reqId || ""}
            onChange={(e) => onChange({ ...reqData, jobId: e.target.value })}
          />

          {errors[`req-id-${index}`] && (
            <div className="error text-danger">
              {" "}
              {errors[`req-id-${index}`]}
            </div>
          )}
        </div>
      </div>

      
      <div className="mt-3">
        <label className="form-label">Talents</label>

        <div className="mt-2">
          {(reqData.talents || []).map((t) => (
            <TalentItem
              key={t.id}
              talent={t}
              readonly={readonly}
              onToggle={(checked) => toggleTalent(t.id, checked)}
              onDetailChange={(field, value) =>
                updateTalentDetail(t.id, field, value)
              }
              errors={errors}
              index={index}
              poType={poType}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
