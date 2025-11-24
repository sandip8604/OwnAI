
export default function TalentItem({
  talent,
  readonly,
  onToggle,
  onDetailChange,
  errors,
  index,
}) {
  return (
    <div className="border rounded p-3 mb-3 w-50">
      {/* Checkbox Row */}
      <div className="form-check">
        {!readonly ? (
          <input
            className="form-check-input"
            type="checkbox"
            checked={!!talent.selected}
            onChange={(e) => onToggle(e.target.checked)}
            id={`talent-${talent.id}`}
          />
        ) : (
          <input
            className="form-check-input"
            type="checkbox"
            checked={!!talent.selected}
            readOnly
          />
        )}

        <label
          className="form-check-label ms-2"
          htmlFor={`talent-${talent.id}`}
        >
          {talent.name} {talent.stage ? `(${talent.stage})` : ""}
        </label>
      </div>

      {/* Expanded Fields When Selected */}
      {talent.selected && (
        <div className="row gy-3 mt-2">
          {/* Simple Detail Input */}
          <div className="col-md-12">
            <label className="form-label text-secondary">
              Detail <span className="text-danger">*</span>
            </label>

            {!readonly ? (
              <input
                className="form-control"
                value={talent.detail || ""}
                onChange={(e) => onDetailChange("detail", e.target.value)}
                placeholder="Enter details"
              />
            ) : (
              <div className="po-readonly">{talent.detail || "-"}</div>
            )}

            {/* Error Handling */}
            {errors && errors[`req-${index}-talent-${talent.id}-detail`] && (
              <div className="text-danger">
                {errors[`req-${index}-talent-${talent.id}-detail`]}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
