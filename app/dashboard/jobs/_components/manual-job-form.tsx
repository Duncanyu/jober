"use client";

import { useState, type FormEvent } from "react";
import type { JobEmploymentType, JobStatus } from "@/lib/database.types";
import {
  employmentTypeOptions,
  jobStatusOptions,
  prepareManualJobRecord,
  type PreparedManualJobRecord,
} from "@/lib/jobs/mvp2-placeholders";

export function ManualJobForm() {
  const [preparedRecord, setPreparedRecord] =
    useState<PreparedManualJobRecord | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const record = prepareManualJobRecord({
      companyName: getFormValue(formData, "companyName"),
      title: getFormValue(formData, "title"),
      jobUrl: getFormValue(formData, "jobUrl"),
      location: getFormValue(formData, "location"),
      employmentType: getFormValue(
        formData,
        "employmentType",
      ) as JobEmploymentType,
      postingText: getFormValue(formData, "postingText"),
      sourcePlatform: getFormValue(formData, "sourcePlatform"),
      status: getFormValue(formData, "status") as JobStatus,
      prepareApplication: formData.get("prepareApplication") === "on",
    });

    setPreparedRecord(record);
  }

  return (
    <section className="split-grid">
      <form className="form-panel" onSubmit={handleSubmit}>
        <div className="panel-heading">
          <h2>Job details</h2>
          <span className="pill neutral">Manual</span>
        </div>

        <div className="form-grid">
          <label className="field" htmlFor="companyName">
            <span>Company name</span>
            <input
              className="input"
              id="companyName"
              name="companyName"
              required
              type="text"
            />
          </label>

          <label className="field" htmlFor="title">
            <span>Job title</span>
            <input className="input" id="title" name="title" required type="text" />
          </label>

          <label className="field full" htmlFor="jobUrl">
            <span>Job URL</span>
            <input className="input" id="jobUrl" name="jobUrl" type="url" />
          </label>

          <label className="field" htmlFor="location">
            <span>Location</span>
            <input className="input" id="location" name="location" type="text" />
          </label>

          <label className="field" htmlFor="employmentType">
            <span>Employment type</span>
            <select
              className="input"
              defaultValue="full_time"
              id="employmentType"
              name="employmentType"
            >
              {employmentTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field" htmlFor="sourcePlatform">
            <span>Source platform</span>
            <input
              className="input"
              id="sourcePlatform"
              name="sourcePlatform"
              placeholder="Company site"
              type="text"
            />
          </label>

          <label className="field" htmlFor="status">
            <span>Status</span>
            <select
              className="input"
              defaultValue="draft"
              id="status"
              name="status"
            >
              {jobStatusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field full" htmlFor="postingText">
            <span>Posting text</span>
            <textarea
              className="textarea"
              id="postingText"
              name="postingText"
              rows={9}
            />
          </label>

          <label className="checkbox-field full" htmlFor="prepareApplication">
            <input
              defaultChecked
              id="prepareApplication"
              name="prepareApplication"
              type="checkbox"
            />
            <span>Prepare application tracking record</span>
          </label>
        </div>

        <div className="form-actions">
          <button className="button primary" type="submit">
            Prepare record
          </button>
        </div>
      </form>

      <aside className="record-preview" aria-live="polite">
        <div className="panel-heading">
          <h2>Prepared record</h2>
          <span className="pill warning">Local draft</span>
        </div>

        {preparedRecord ? (
          <dl className="detail-list">
            <div className="detail-row">
              <dt>Company</dt>
              <dd>{preparedRecord.company.name}</dd>
            </div>
            <div className="detail-row">
              <dt>Title</dt>
              <dd>{preparedRecord.job.title}</dd>
            </div>
            <div className="detail-row">
              <dt>Status</dt>
              <dd>{preparedRecord.job.status}</dd>
            </div>
            <div className="detail-row">
              <dt>Application</dt>
              <dd>{preparedRecord.application?.status ?? "not prepared"}</dd>
            </div>
          </dl>
        ) : (
          <div className="empty-state">
            <strong>No record prepared</strong>
            <span>Submit the form to build the company, job, and application payload.</span>
          </div>
        )}
      </aside>
    </section>
  );
}

function getFormValue(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}
