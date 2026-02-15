# Walkthrough - Sunday Attendance App (Ver 9.5)

The application has been finalized with all requested features.

## Visuals
- **UI Theme**: Standard Blue/White/Gray (Ver 9.4 style) for maximum readability.
- **Status Display**: Full-cell colored badges with a "sparkle" animation for "参加" (Green) and "不参加" (Red).
- **Layout**: Optimized column widths (Name 20% / Status 20% / Comment 60%) to prevent wrapping on mobile.

## Features
1. **Calendar Navigation**:
   - Monthly navigation dropdown (March - Dec).
   - "Back to Top" button appears on scroll.
   - Specific Date Logic:
     - 12/6 (Sun) excluded.
     - 12/5 (Sat) included.
     - Title for Dec: "12月 (納会予定)".

2. **Attendance Logic**:
   - **Past Date Locking**: Dates before "today" are effectively disabled (grayed out, unclickable, labeled "(終了)").
   - **Exclusion List**: Specific dates (e.g., 3/1, 3/8...) are hidden based on a configurable list in the code.

3. **Data & Terminology**:
   - Terms: "参加" (Participate) / "不参加" (Not Participate).
   - Backend Compatibility: Automatically maps legacy "出席/欠席" data to new terms for display.
   - Real-time Statistics: Shows count of Participate/Not Participate/Unanswered at the top of the table.

4. **Safety & Debugging**:
   - Warning Message: "Warning: Overwrites existing registration" (red box).
   - Debug Log: Collapsible logs at the bottom for troubleshooting connection issues.

## Final Files
- **Frontend**: `index.html` (Ver 9.5)
- **Backend**: `code.gs` (Ver 7.0 logic compatible with 9.5)

The project is now complete and ready for deployment.
