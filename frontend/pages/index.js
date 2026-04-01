import Head from 'next/head';
import { useState, useCallback } from 'react';

const TODAY = new Date().toISOString().split('T')[0];

const INITIAL = {
  party1Company: '',
  party1Name: '',
  party1Title: '',
  party1Address: '',
  party2Company: '',
  party2Name: '',
  party2Title: '',
  party2Address: '',
  purpose: 'Evaluating whether to enter into a business relationship with the other party.',
  effectiveDate: TODAY,
  mndaTermType: 'expires',
  mndaTermYears: '1',
  confidentialityTermType: 'years',
  confidentialityTermYears: '1',
  governingLaw: '',
  jurisdiction: '',
  modifications: '',
};

function val(v, placeholder) {
  if (!v || !v.trim()) {
    return <span className="field-value empty">{placeholder}</span>;
  }
  return <span className="field-value">{v}</span>;
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function NDAPreview({ f }) {
  return (
    <div className="nda-doc">
      {/* Cover Page */}
      <h1>Mutual Non-Disclosure Agreement</h1>
      <p className="nda-subtitle">
        CommonPaper Mutual NDA Standard Terms Version 1.0
      </p>

      <div className="using-section">
        <strong>Using This Agreement:</strong> This Mutual Non-Disclosure Agreement consists of (1) this Cover
        Page and (2) the Common Paper Mutual NDA Standard Terms Version 1.0 identical to those posted at{' '}
        <em>commonpaper.com/standards/mutual-nda/1.0</em>. Any modifications should be listed in the
        &ldquo;MNDA Modifications&rdquo; section below.
      </div>

      <div className="cover-fields">

        <div className="cover-field-row">
          <div className="cover-field-label">Purpose</div>
          <div className="cover-field-content">
            <span className="field-label">How Confidential Information may be used</span>
            {val(f.purpose, 'Enter purpose')}
          </div>
        </div>

        <div className="cover-field-row">
          <div className="cover-field-label">Effective Date</div>
          <div className="cover-field-content">
            {f.effectiveDate
              ? <span className="field-value">{formatDate(f.effectiveDate)}</span>
              : <span className="field-value empty">Select a date</span>}
          </div>
        </div>

        <div className="cover-field-row">
          <div className="cover-field-label">MNDA Term</div>
          <div className="cover-field-content">
            <span className="field-label">The length of this MNDA</span>
            {f.mndaTermType === 'expires'
              ? <span className="field-value">
                  Expires {val(f.mndaTermYears, 'N')} year(s) from Effective Date.
                </span>
              : <span className="field-value">
                  Continues until terminated in accordance with the terms of the MNDA.
                </span>}
          </div>
        </div>

        <div className="cover-field-row">
          <div className="cover-field-label">Term of Confidentiality</div>
          <div className="cover-field-content">
            <span className="field-label">How long Confidential Information is protected</span>
            {f.confidentialityTermType === 'years'
              ? <span className="field-value">
                  {val(f.confidentialityTermYears, 'N')} year(s) from Effective Date, but in the case of trade
                  secrets until no longer a trade secret under applicable laws.
                </span>
              : <span className="field-value">In perpetuity.</span>}
          </div>
        </div>

        <div className="cover-field-row">
          <div className="cover-field-label">Governing Law &amp; Jurisdiction</div>
          <div className="cover-field-content">
            <p>Governing Law: {val(f.governingLaw, 'Enter state')}</p>
            <p>Jurisdiction: {val(f.jurisdiction, 'Enter city/county and state')}</p>
          </div>
        </div>

        {f.modifications && (
          <div className="cover-field-row">
            <div className="cover-field-label">MNDA Modifications</div>
            <div className="cover-field-content">{f.modifications}</div>
          </div>
        )}

      </div>

      <p>
        By signing this Cover Page, each party agrees to enter into this MNDA as of the Effective Date.
      </p>

      <table className="signature-table">
        <thead>
          <tr>
            <th style={{ width: '30%' }}></th>
            <th>
              {f.party1Company
                ? f.party1Company
                : <span className="field-value empty">Party 1</span>}
            </th>
            <th>
              {f.party2Company
                ? f.party2Company
                : <span className="field-value empty">Party 2</span>}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Signature</strong></td>
            <td><span className="sig-label">Signature</span></td>
            <td><span className="sig-label">Signature</span></td>
          </tr>
          <tr>
            <td><strong>Print Name</strong></td>
            <td>{val(f.party1Name, 'Name')}</td>
            <td>{val(f.party2Name, 'Name')}</td>
          </tr>
          <tr>
            <td><strong>Title</strong></td>
            <td>{val(f.party1Title, 'Title')}</td>
            <td>{val(f.party2Title, 'Title')}</td>
          </tr>
          <tr>
            <td><strong>Company</strong></td>
            <td>{val(f.party1Company, 'Company')}</td>
            <td>{val(f.party2Company, 'Company')}</td>
          </tr>
          <tr>
            <td><strong>Notice Address</strong></td>
            <td style={{ whiteSpace: 'pre-wrap' }}>{val(f.party1Address, 'Address')}</td>
            <td style={{ whiteSpace: 'pre-wrap' }}>{val(f.party2Address, 'Address')}</td>
          </tr>
          <tr>
            <td><strong>Date</strong></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>

      {/* Standard Terms */}
      <div className="standard-terms">
        <h2>Standard Terms</h2>

        <ol>
          <li>
            <strong>Introduction.</strong> This Mutual Non-Disclosure Agreement (which incorporates these
            Standard Terms and the Cover Page) (&ldquo;<strong>MNDA</strong>&rdquo;) allows each party
            (&ldquo;<strong>Disclosing Party</strong>&rdquo;) to disclose or make available information in
            connection with the{' '}
            {f.purpose ? <em>&ldquo;{f.purpose}&rdquo;</em> : <span className="field-value empty">Purpose</span>}{' '}
            which (1) the Disclosing Party identifies as &ldquo;confidential&rdquo;,
            &ldquo;proprietary&rdquo;, or the like or (2) should be reasonably understood as confidential
            or proprietary (&ldquo;<strong>Confidential Information</strong>&rdquo;). Each party&rsquo;s
            Confidential Information also includes the existence and status of the parties&rsquo;
            discussions and information on the Cover Page.
          </li>

          <li>
            <strong>Use and Protection of Confidential Information.</strong> The Receiving Party shall:
            (a) use Confidential Information solely for the Purpose; (b) not disclose Confidential
            Information to third parties without prior written approval; and (c) protect Confidential
            Information using at least the same protections it uses for its own similar information, but
            no less than a reasonable standard of care.
          </li>

          <li>
            <strong>Exceptions.</strong> The Receiving Party&rsquo;s obligations do not apply to
            information that: (a) is or becomes publicly available through no fault of the Receiving
            Party; (b) it rightfully knew prior to receipt; (c) it rightfully obtained from a third
            party without restrictions; or (d) it independently developed without using the Confidential
            Information.
          </li>

          <li>
            <strong>Disclosures Required by Law.</strong> The Receiving Party may disclose Confidential
            Information to the extent required by law, provided it gives the Disclosing Party reasonable
            advance notice and cooperates with efforts to obtain confidential treatment.
          </li>

          <li>
            <strong>Term and Termination.</strong> This MNDA commences on the{' '}
            {f.effectiveDate
              ? <span className="field-value">{formatDate(f.effectiveDate)}</span>
              : <span className="field-value empty">Effective Date</span>}{' '}
            and{' '}
            {f.mndaTermType === 'expires'
              ? <>expires {val(f.mndaTermYears, 'N')} year(s) from the Effective Date.</>
              : <>continues until terminated in accordance with its terms.</>}{' '}
            The Receiving Party&rsquo;s obligations relating to Confidential Information will survive for
            the Term of Confidentiality despite any expiration or termination.
          </li>

          <li>
            <strong>Return or Destruction of Confidential Information.</strong> Upon expiration,
            termination, or request, the Receiving Party will: (a) cease using Confidential Information;
            (b) destroy or return all Confidential Information; and (c) confirm compliance in writing if
            requested.
          </li>

          <li>
            <strong>Proprietary Rights.</strong> The Disclosing Party retains all intellectual property
            and other rights in its Confidential Information, and its disclosure grants no license under
            such rights.
          </li>

          <li>
            <strong>Disclaimer.</strong> ALL CONFIDENTIAL INFORMATION IS PROVIDED &ldquo;AS IS&rdquo;,
            WITH ALL FAULTS, AND WITHOUT WARRANTIES, INCLUDING THE IMPLIED WARRANTIES OF TITLE,
            MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
          </li>

          <li>
            <strong>Governing Law and Jurisdiction.</strong> This MNDA is governed by the laws of the
            State of{' '}
            {val(f.governingLaw, 'Governing Law State')}.
            Any legal proceedings must be instituted in the federal or state courts located in{' '}
            {val(f.jurisdiction, 'Jurisdiction')}.
          </li>

          <li>
            <strong>Equitable Relief.</strong> A breach of this MNDA may cause irreparable harm for
            which monetary damages are an insufficient remedy. Upon breach, the Disclosing Party is
            entitled to seek appropriate equitable relief.
          </li>

          <li>
            <strong>General.</strong> Neither party may assign this MNDA without prior written consent,
            except in connection with a merger or acquisition. This MNDA constitutes the entire
            agreement of the parties with respect to its subject matter and supersedes all prior
            understandings. This MNDA may only be amended by a written agreement signed by both parties.
          </li>
        </ol>

        <p className="footer-note">
          Common Paper Mutual Non-Disclosure Agreement{' '}
          <a href="https://commonpaper.com/standards/mutual-nda/1.0/" target="_blank" rel="noreferrer">
            Version 1.0
          </a>{' '}
          free to use under{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [f, setF] = useState(INITIAL);

  const set = useCallback((field) => (e) => {
    setF(prev => ({ ...prev, [field]: e.target.value }));
  }, []);

  return (
    <>
      <Head>
        <title>Mutual NDA Creator</title>
        <meta name="description" content="Create a Mutual Non-Disclosure Agreement" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="app-header">
        <div>
          <h1>Mutual NDA Creator</h1>
          <div className="subtitle">Fill in the form to generate your agreement</div>
        </div>
        <button className="btn-download" onClick={() => window.print()}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Download / Print
        </button>
      </header>

      <div className="layout">
        {/* ── Form Panel ── */}
        <aside className="form-panel">
          <div className="form-panel-inner">

            <div className="form-section">
              <h2>Party 1</h2>
              <div className="field">
                <label>Company Name</label>
                <input type="text" value={f.party1Company} onChange={set('party1Company')} placeholder="Acme Inc." />
              </div>
              <div className="field">
                <label>Contact Name</label>
                <input type="text" value={f.party1Name} onChange={set('party1Name')} placeholder="Jane Smith" />
              </div>
              <div className="field">
                <label>Title</label>
                <input type="text" value={f.party1Title} onChange={set('party1Title')} placeholder="CEO" />
              </div>
              <div className="field">
                <label>Notice Address</label>
                <textarea value={f.party1Address} onChange={set('party1Address')} placeholder="123 Main St&#10;New York, NY 10001" rows={3} />
              </div>
            </div>

            <div className="form-section">
              <h2>Party 2</h2>
              <div className="field">
                <label>Company Name</label>
                <input type="text" value={f.party2Company} onChange={set('party2Company')} placeholder="Beta Corp." />
              </div>
              <div className="field">
                <label>Contact Name</label>
                <input type="text" value={f.party2Name} onChange={set('party2Name')} placeholder="John Doe" />
              </div>
              <div className="field">
                <label>Title</label>
                <input type="text" value={f.party2Title} onChange={set('party2Title')} placeholder="CTO" />
              </div>
              <div className="field">
                <label>Notice Address</label>
                <textarea value={f.party2Address} onChange={set('party2Address')} placeholder="456 Oak Ave&#10;San Francisco, CA 94105" rows={3} />
              </div>
            </div>

            <div className="form-section">
              <h2>Agreement Terms</h2>

              <div className="field">
                <label>Purpose</label>
                <textarea value={f.purpose} onChange={set('purpose')} rows={3} />
              </div>

              <div className="field">
                <label>Effective Date</label>
                <input type="date" value={f.effectiveDate} onChange={set('effectiveDate')} />
              </div>

              <div className="field">
                <label>MNDA Term</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      value="expires"
                      checked={f.mndaTermType === 'expires'}
                      onChange={set('mndaTermType')}
                    />
                    <span>
                      Expires after
                      <span className="radio-sub-input">
                        <input
                          type="number"
                          min="1"
                          value={f.mndaTermYears}
                          onChange={set('mndaTermYears')}
                          disabled={f.mndaTermType !== 'expires'}
                        />
                        <span>year(s) from Effective Date</span>
                      </span>
                    </span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      value="continues"
                      checked={f.mndaTermType === 'continues'}
                      onChange={set('mndaTermType')}
                    />
                    <span>Continues until terminated</span>
                  </label>
                </div>
              </div>

              <div className="field">
                <label>Term of Confidentiality</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      value="years"
                      checked={f.confidentialityTermType === 'years'}
                      onChange={set('confidentialityTermType')}
                    />
                    <span>
                      Protected for
                      <span className="radio-sub-input">
                        <input
                          type="number"
                          min="1"
                          value={f.confidentialityTermYears}
                          onChange={set('confidentialityTermYears')}
                          disabled={f.confidentialityTermType !== 'years'}
                        />
                        <span>year(s)</span>
                      </span>
                    </span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      value="perpetuity"
                      checked={f.confidentialityTermType === 'perpetuity'}
                      onChange={set('confidentialityTermType')}
                    />
                    <span>In perpetuity</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Governing Law</h2>
              <div className="field">
                <label>State</label>
                <input type="text" value={f.governingLaw} onChange={set('governingLaw')} placeholder="Delaware" />
              </div>
              <div className="field">
                <label>Jurisdiction</label>
                <input type="text" value={f.jurisdiction} onChange={set('jurisdiction')} placeholder="New Castle County, DE" />
              </div>
            </div>

            <div className="form-section">
              <h2>Modifications</h2>
              <div className="field">
                <label>Any modifications to the standard terms</label>
                <textarea value={f.modifications} onChange={set('modifications')} placeholder="Leave blank if none" rows={4} />
              </div>
            </div>

          </div>
        </aside>

        {/* ── Preview Panel ── */}
        <main className="preview-panel">
          <div className="preview-card">
            <NDAPreview f={f} />
          </div>
        </main>
      </div>
    </>
  );
}
