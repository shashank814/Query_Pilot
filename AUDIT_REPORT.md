# QueryPilot source audit and fixes

This report describes the code changes made to the uploaded source snapshot. It is not a claim that external services have been integration-tested; the server `.env` was intentionally absent from the upload.

## Fixes applied

### Dataset parsing and storage
- CSV parsing now reads raw rows, handles a UTF-8 BOM, and uses the first populated row as headers.
- Excel parsing selects the first worksheet with data and uses the same row-to-record conversion.
- Empty headers receive stable names, duplicate headers are made unique, and trailing data columns are retained.
- The parser, upload allow-list, and Mongoose file-type enum are aligned on CSV, XLSX, and PDF.
- CSV/XLSX uploads no longer call the PDF vector-indexing pipeline. PDF indexing failures roll back the partially created dataset and attempt vector cleanup.
- Temporary uploaded files are removed in a `finally` block.

### Analysis and chat
- Analysis now supports `columnInfo` rather than rejecting it as an invalid operation.
- Semantic column matching provides a deterministic fallback for common fields such as salary, sales, employee name, department, city, and date.
- Clarification answers are passed back with their original question. Numbered answers such as `4` map to the fourth dataset column and do not replace the original analysis operation.
- Clarification context is kept out of the ordinary Redis cache path.
- Grouped aggregations infer common aggregation types and return displayable tables/charts.
- “Who has the highest/lowest value?” can return the matching record(s), not only the numeric value.
- Filter, group, grouped aggregation, Top-N, trend, and column-info results include table/chart presentation data where appropriate.
- The analysis page excludes PDFs, which belong in Document Q&A.

### Authentication and API
- The profile endpoint returns the user's name and email, not only an ID.
- Axios retries one unauthorized request after refreshing the HTTP-only access-token cookie; concurrent refresh attempts share one promise.
- Cookie settings support cross-site production deployments (`COOKIE_SAME_SITE=none` with HTTPS).
- Server startup validates required environment variables before importing AI route modules and connecting Redis.
- Redis connection is lazy until startup validation completes.
- The health endpoint now reads the actual Redis client instead of referencing an undefined variable.
- CORS supports a comma-separated allow-list and normalizes origins.
- API 404 and error responses are JSON; Multer errors are handled centrally.
- History's `/clear` route is registered before `/:id`, so it is not mistaken for an ID.

### PDF Q&A
- PDF Q&A refuses to generate an answer when retrieval returns no relevant chunks, preventing an empty-context LLM answer.
- Document endpoints validate the request and restrict retrieval to the authenticated user's PDF dataset.

## Verification completed

- `node --test` in `server/`: **9 tests passed** (CSV/XLSX parser tests and deterministic analysis tests).
- Existing deterministic backend scripts passed: `testAggregate.js`, `testAllAnalysis.js`, `testAnalysisService.js`, `testResultFormatter.js`, and `testValidation.js`.
- All backend `.js` files passed `node --check`.
- All relative imports in the source tree resolved.
- The parser smoke test confirmed headers `Name`, `Department`, `City`, `Salary`, `Sales` for both CSV and XLSX fixtures.

## Not verified in this environment

- The frontend production build and ESLint run could not be completed because dependency installation timed out and Vite was unavailable in the review environment.
- Live MongoDB, Redis, Groq, Voyage AI, cookie/CORS deployment, and Atlas Vector Search operations require the user's own environment variables and external services.
- The original server `.env` was not included and must be recreated from `server/.env.example`.

## Important after replacing the project

Existing CSV/XLSX dataset records in MongoDB are not automatically reparsed by code changes. Delete the old incorrectly parsed dataset and upload the source file again to store the corrected headers and rows.
