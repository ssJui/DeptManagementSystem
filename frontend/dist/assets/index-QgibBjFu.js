(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={user:JSON.parse(localStorage.getItem(`user`))||null,activeTab:`overview`,activeStudentTab:`register`,activeSubTab:`grades`,toast:{text:``,isError:!1},selectedSection:``,attendanceDate:new Date().toISOString().split(`T`)[0],viewAttendanceLog:!1,students:[],faculty:[],courses:[],sections:[],mySchedule:[],transcript:{records:[],cgpa:`0.00`,completedCredits:0},roster:[],attendanceReport:{totalSessions:0,records:[]},analytics:{metrics:{class_average:0,class_high:0,class_low:0,enrolled_count:0},distribution:{A:0,B:0,C:0,F:0}},searchQuery:``,modal:{open:!1,type:``,data:null}};async function t(e,t={}){let n=localStorage.getItem(`token`),r={"Content-Type":`application/json`,...n?{Authorization:`Bearer ${n}`}:{},...t.headers||{}},i={...t,headers:r};t.body&&typeof t.body==`object`&&(i.body=JSON.stringify(t.body));let a=await fetch(`http://localhost:5000/api${e}`,i);if(!a.ok){let e=await a.json().catch(()=>({})),t=Error(e.message||`API request failed`);throw t.status=a.status,t.data=e,t}return a.status===204?null:a.json()}function n(t,n=!1){e.toast={text:t,isError:n},r(),setTimeout(()=>{e.toast.text===t&&(e.toast={text:``,isError:!1},r())},5e3)}function r(){let t=document.getElementById(`global-toast`);if(t||(t=document.createElement(`div`),t.id=`global-toast`,document.body.appendChild(t)),!e.toast.text){t.className=`hidden`,t.innerHTML=``;return}let n=e.toast.isError;t.className=`alert ${n?`alert-danger`:`alert-info`} animate-pulse`,t.style.position=`fixed`,t.style.top=`1rem`,t.style.right=`1rem`,t.style.zIndex=`9999`,t.style.boxShadow=`var(--shadow-lg)`,t.innerText=e.toast.text}function i(){let t=document.createElement(`header`);t.className=`topbar`;let n=document.createElement(`div`);n.className=`welcome-badge`,n.innerHTML=`
    <span class="status-dot-pulse"></span>
    <span>Welcome, <span style="color: var(--primary); font-weight: 800;">${e.user.name}</span></span>
    <span class="role-tag">${e.user.role}</span>
  `;let r=document.createElement(`button`);return r.className=`btn btn-secondary`,r.innerText=`Sign Out`,r.onclick=()=>{localStorage.removeItem(`user`),localStorage.removeItem(`token`),e.user=null,L()},t.appendChild(n),t.appendChild(r),t}var a={overview:`<svg class="sidebar-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>`,students:`<svg class="sidebar-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`,faculty:`<svg class="sidebar-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`,courses:`<svg class="sidebar-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.168.477-4.5 1.253" /></svg>`,sections:`<svg class="sidebar-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>`,statsGraph:`<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`};function o(){let n=document.getElementById(`root`),r=document.createElement(`div`);r.className=`login-container`,r.innerHTML=`
    <div class="login-glow-1"></div>
    <div class="login-glow-2"></div>

    <div class="login-card">
      <div class="login-header">
        <div class="login-logo">
          <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
        </div>
        <h2 class="login-title">University Portal</h2>
        <p class="login-subtitle">DBMS Course Project Registry</p>
      </div>

      <div id="login-error" class="hidden alert alert-danger animate-pulse"></div>

      <form id="login-form">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" id="login-email" required class="form-input" placeholder="name@univ.edu" />
        </div>

        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" id="login-password" required class="form-input" placeholder="••••••••" />
        </div>

        <button type="submit" id="login-submit" class="btn btn-primary" style="width: 100%; padding: 0.75rem 1.25rem;">
          Sign In Gateway
        </button>
      </form>

      <div class="demo-box">
        <p style="font-weight: 700; text-transform: uppercase; color: var(--slate-300); tracking: 0.05em;">Default Demo Credentials:</p>
        <div style="display: flex; flex-direction: column; gap: 0.375rem;">
          <p>• Admin: <span class="code-highlight">admin@univ.edu</span> / <span class="code-highlight">admin</span></p>
          <p>• Student: <span class="code-highlight">john@student.univ.edu</span> / <span class="code-highlight">student</span></p>
          <p>• Faculty: <span class="code-highlight">turing@univ.edu</span> / <span class="code-highlight">hash123</span></p>
        </div>
      </div>

    </div>
  `,n.appendChild(r),document.getElementById(`login-form`).onsubmit=async n=>{n.preventDefault();let r=document.getElementById(`login-email`).value,i=document.getElementById(`login-password`).value,a=document.getElementById(`login-submit`),o=document.getElementById(`login-error`);o.className=`hidden`,a.disabled=!0,a.innerText=`Authenticating Credentials...`;try{let n=await t(`/auth/login`,{method:`POST`,body:{email:r,password:i}});localStorage.setItem(`user`,JSON.stringify(n.user)),localStorage.setItem(`token`,n.token),e.user=n.user,e.activeTab=`overview`,e.activeStudentTab=`register`,e.activeSubTab=`grades`,L()}catch(e){console.error(e),o.innerText=e.message||`Connection to authentication server failed.`,o.className=`alert alert-danger animate-pulse`,a.disabled=!1,a.innerText=`Sign In Gateway`}}}function s(){let t=document.createElement(`div`);t.className=`dashboard-layout`;let n=document.createElement(`aside`);n.className=`sidebar`,n.innerHTML=`
    <div class="sidebar-brand">
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
      <span>Univ Admin</span>
    </div>
  `;let r=document.createElement(`div`);r.className=`sidebar-menu`;let o=document.createElement(`nav`);o.className=`sidebar-nav`,[`overview`,`students`,`faculty`,`courses`,`sections`].forEach(t=>{let n=document.createElement(`button`);n.className=`sidebar-link ${e.activeTab===t?`active`:``}`,n.innerHTML=`${a[t]} <span style="text-transform: capitalize;">${t}</span>`,n.onclick=()=>{e.activeTab=t,e.searchQuery=``,L()},o.appendChild(n)}),r.appendChild(o);let s=document.createElement(`div`);s.className=`sidebar-footer`,s.innerText=`DBMS Management Portal v2.0`,n.appendChild(r),n.appendChild(s);let l=document.createElement(`main`);l.className=`main-shell`,l.appendChild(i());let u=document.createElement(`div`);return u.className=`content-wrapper`,l.appendChild(u),t.appendChild(n),t.appendChild(l),c(u),t}async function c(r){let i=document.createElement(`div`);i.className=`flex justify-between items-center`,i.style.marginBottom=`2rem`;let a=``;if(e.activeTab===`overview`?a=`Real-time database analytics and activity feeds.`:e.activeTab===`students`?a=`Register new student accounts and adjust current term parameters.`:e.activeTab===`faculty`?a=`Control advisor designations and office assignments.`:e.activeTab===`courses`?a=`Maintain core curriculum catalog and mapping prerequisites.`:e.activeTab===`sections`&&(a=`Schedule routine offerings, time slots, and verify conflicts.`),i.innerHTML=`
    <div>
      <h1 style="font-size: 1.875rem; font-weight: 800; color: var(--slate-800); text-transform: uppercase;">
        ${e.activeTab===`overview`?`Department Metrics`:`Manage ${e.activeTab}`}
      </h1>
      <p style="font-size: 0.875rem; color: var(--slate-500); margin-top: 0.25rem;">${a}</p>
    </div>
  `,e.activeTab!==`overview`){let t=document.createElement(`button`);t.className=`btn btn-primary`,t.innerHTML=`<svg style="margin-right: 0.375rem" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg> Create ${e.activeTab.slice(0,-1)}`,t.onclick=()=>y(null),i.appendChild(t)}r.appendChild(i);let o=document.createElement(`div`);r.appendChild(o);try{e.activeTab===`overview`?(l(await t(`/admin/stats`)),o.appendChild(u())):e.activeTab===`students`?(e.students=await t(`/admin/students`),o.appendChild(d())):e.activeTab===`faculty`?(e.faculty=await t(`/admin/faculty`),o.appendChild(p())):e.activeTab===`courses`?(e.courses=await t(`/admin/courses`),o.appendChild(h())):e.activeTab===`sections`&&(e.sections=await t(`/admin/sections`),e.courses=await t(`/admin/courses`),e.faculty=await t(`/admin/faculty`),o.appendChild(_()))}catch(e){n(e.message,!0)}}function l(t){e.metrics=t.metrics,e.recentActivity=t.recentActivity}function u(){let t=document.createElement(`div`);t.className=`space-y-6`,t.innerHTML=`
    <!-- Aggregate Cards -->
    <div class="grid grid-cols-4">
      <div class="stat-card">
        <div class="stat-card-header">
          <p class="stat-card-title">Total Students</p>
          <span class="stat-card-icon-wrap blue">${a.students}</span>
        </div>
        <p class="stat-card-value">${e.metrics.total_students}</p>
      </div>

      <div class="stat-card">
        <div class="stat-card-header">
          <p class="stat-card-title">Total Faculty</p>
          <span class="stat-card-icon-wrap emerald">${a.faculty}</span>
        </div>
        <p class="stat-card-value">${e.metrics.total_faculty}</p>
      </div>

      <div class="stat-card">
        <div class="stat-card-header">
          <p class="stat-card-title">Courses Catalog</p>
          <span class="stat-card-icon-wrap amber">${a.courses}</span>
        </div>
        <p class="stat-card-value">${e.metrics.total_courses}</p>
      </div>

      <div class="stat-card">
        <div class="stat-card-header">
          <p class="stat-card-title">Dept. Average Score</p>
          <span class="stat-card-icon-wrap indigo">${a.statsGraph}</span>
        </div>
        <p class="stat-card-value">${e.metrics.department_average_score}%</p>
      </div>
    </div>

    <!-- Recent Grade Updates -->
    <div class="card" style="margin-top: 1.5rem;">
      <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 1rem;">Recent Grade Publications</h2>
      <div id="recent-feed-container"></div>
    </div>
  `;let n=t.querySelector(`#recent-feed-container`);if(e.recentActivity.length===0)n.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400);">No grades logged in the registry database yet.</p>`;else{let t=document.createElement(`table`);t.className=`data-table`,t.innerHTML=`
      <thead>
        <tr>
          <th>Student</th>
          <th>Course Code</th>
          <th>Total Marks</th>
          <th style="text-align: center;">Calculated Grade</th>
        </tr>
      </thead>
      <tbody id="recent-rows"></tbody>
    `;let r=t.querySelector(`#recent-rows`);e.recentActivity.forEach(e=>{let t=document.createElement(`tr`);t.innerHTML=`
        <td style="font-weight: 600; color: var(--slate-800);">${e.student_name}</td>
        <td class="font-mono-tag" style="color: var(--primary); font-weight: 700;">${e.course_code}</td>
        <td>${e.total_score}%</td>
        <td style="text-align: center;">
          <span class="badge ${e.letter_grade===`F`?`badge-danger`:`badge-success`}">${e.letter_grade}</span>
        </td>
      `,r.appendChild(t)}),n.appendChild(t)}return t}function d(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <div style="margin-bottom: 1.5rem;">
      <input
        type="text"
        id="student-search-input"
        placeholder="Search students by name, registration no., or email..."
        value="${e.searchQuery}"
        class="modal-form-input"
        style="max-width: 24rem;"
      />
    </div>
    <div class="table-wrapper" id="students-table-container"></div>
  `;let n=t.querySelector(`#student-search-input`);return n.oninput=n=>{e.searchQuery=n.target.value,f(t.querySelector(`#students-table-container`))},f(t.querySelector(`#students-table-container`)),t}function f(t){let n=e.searchQuery.toLowerCase(),r=e.students.filter(e=>e.name.toLowerCase().includes(n)||e.student_reg_no.toLowerCase().includes(n)||e.email.toLowerCase().includes(n));if(t.innerHTML=``,r.length===0){t.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No students found matching your parameters.</p>`;return}let i=document.createElement(`table`);i.className=`data-table`,i.innerHTML=`
    <thead>
      <tr>
        <th>Student ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Registration No</th>
        <th style="text-align: center;">Batch</th>
        <th style="text-align: center;">Semester</th>
        <th style="text-align: center;">Actions</th>
      </tr>
    </thead>
    <tbody id="students-rows"></tbody>
  `;let a=i.querySelector(`#students-rows`);r.forEach(e=>{let t=document.createElement(`tr`);t.innerHTML=`
      <td class="font-mono-tag">${e.id}</td>
      <td style="font-weight: 600; color: var(--slate-800);">${e.name}</td>
      <td>${e.email}</td>
      <td style="font-weight: 600;">${e.student_reg_no}</td>
      <td style="text-align: center;">${e.batch_year}</td>
      <td style="text-align: center;">Sem-${e.current_semester}</td>
      <td style="text-align: center;" id="action-cell-${e.id}"></td>
    `;let n=document.createElement(`button`);n.className=`btn btn-secondary`,n.style.padding=`0.25rem 0.5rem`,n.style.fontSize=`0.75rem`,n.style.marginRight=`0.375rem`,n.innerText=`Edit`,n.onclick=()=>y(e);let r=document.createElement(`button`);r.className=`btn btn-danger`,r.style.padding=`0.25rem 0.5rem`,r.style.fontSize=`0.75rem`,r.innerText=`Delete`,r.onclick=()=>x(e.id);let i=t.querySelector(`#action-cell-${e.id}`);i.appendChild(n),i.appendChild(r),a.appendChild(t)}),t.appendChild(i)}function p(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <div style="margin-bottom: 1.5rem;">
      <input
        type="text"
        id="faculty-search-input"
        placeholder="Search faculty by advisor name or email..."
        value="${e.searchQuery}"
        class="modal-form-input"
        style="max-width: 24rem;"
      />
    </div>
    <div class="table-wrapper" id="faculty-table-container"></div>
  `;let n=t.querySelector(`#faculty-search-input`);return n.oninput=n=>{e.searchQuery=n.target.value,m(t.querySelector(`#faculty-table-container`))},m(t.querySelector(`#faculty-table-container`)),t}function m(t){let n=e.searchQuery.toLowerCase(),r=e.faculty.filter(e=>e.name.toLowerCase().includes(n)||e.email.toLowerCase().includes(n)||e.designation.toLowerCase().includes(n));if(t.innerHTML=``,r.length===0){t.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No instructors found matching your parameters.</p>`;return}let i=document.createElement(`table`);i.className=`data-table`,i.innerHTML=`
    <thead>
      <tr>
        <th>Faculty ID</th>
        <th>Advisor Name</th>
        <th>Email</th>
        <th>Designation</th>
        <th>Office Room</th>
        <th style="text-align: center;">Actions</th>
      </tr>
    </thead>
    <tbody id="faculty-rows"></tbody>
  `;let a=i.querySelector(`#faculty-rows`);r.forEach(e=>{let t=document.createElement(`tr`);t.innerHTML=`
      <td class="font-mono-tag">${e.id}</td>
      <td style="font-weight: 600; color: var(--slate-800);">${e.name}</td>
      <td>${e.email}</td>
      <td>${e.designation}</td>
      <td class="font-mono-tag" style="font-size: 0.75rem;">${e.office_room}</td>
      <td style="text-align: center;" id="action-cell-${e.id}"></td>
    `;let n=document.createElement(`button`);n.className=`btn btn-secondary`,n.style.padding=`0.25rem 0.5rem`,n.style.fontSize=`0.75rem`,n.style.marginRight=`0.375rem`,n.innerText=`Edit`,n.onclick=()=>y(e);let r=document.createElement(`button`);r.className=`btn btn-danger`,r.style.padding=`0.25rem 0.5rem`,r.style.fontSize=`0.75rem`,r.innerText=`Delete`,r.onclick=()=>x(e.id);let i=t.querySelector(`#action-cell-${e.id}`);i.appendChild(n),i.appendChild(r),a.appendChild(t)}),t.appendChild(i)}function h(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <div style="margin-bottom: 1.5rem;">
      <input
        type="text"
        id="courses-search-input"
        placeholder="Search courses by code or title..."
        value="${e.searchQuery}"
        class="modal-form-input"
        style="max-width: 24rem;"
      />
    </div>
    <div class="table-wrapper" id="courses-table-container"></div>
  `;let n=t.querySelector(`#courses-search-input`);return n.oninput=n=>{e.searchQuery=n.target.value,g(t.querySelector(`#courses-table-container`))},g(t.querySelector(`#courses-table-container`)),t}function g(t){let n=e.searchQuery.toLowerCase(),r=e.courses.filter(e=>e.course_code.toLowerCase().includes(n)||e.title.toLowerCase().includes(n));if(t.innerHTML=``,r.length===0){t.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No courses scheduled in syllabus catalog.</p>`;return}let i=document.createElement(`table`);i.className=`data-table`,i.innerHTML=`
    <thead>
      <tr>
        <th>Code</th>
        <th>Course Title</th>
        <th style="text-align: center;">Credits</th>
        <th>Prerequisite Required</th>
        <th style="text-align: center;">Actions</th>
      </tr>
    </thead>
    <tbody id="courses-rows"></tbody>
  `;let a=i.querySelector(`#courses-rows`);r.forEach(e=>{let t=document.createElement(`tr`),n=`<span style="color: var(--slate-300); font-size: 0.75rem;">— None</span>`;e.prerequisite_title&&(n=`<span class="badge badge-info">${e.prerequisite_title}</span>`),t.innerHTML=`
      <td style="font-weight: 700; color: var(--primary);">${e.course_code}</td>
      <td style="font-weight: 600; color: var(--slate-800);">${e.title}</td>
      <td style="text-align: center;">${e.credits} Cr.</td>
      <td>${n}</td>
      <td style="text-align: center;" id="action-cell-${e.id}"></td>
    `;let r=document.createElement(`button`);r.className=`btn btn-secondary`,r.style.padding=`0.25rem 0.5rem`,r.style.fontSize=`0.75rem`,r.style.marginRight=`0.375rem`,r.innerText=`Edit`,r.onclick=()=>y(e);let i=document.createElement(`button`);i.className=`btn btn-danger`,i.style.padding=`0.25rem 0.5rem`,i.style.fontSize=`0.75rem`,i.innerText=`Delete`,i.onclick=()=>x(e.id);let o=t.querySelector(`#action-cell-${e.id}`);o.appendChild(r),o.appendChild(i),a.appendChild(t)}),t.appendChild(i)}function _(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <div style="margin-bottom: 1.5rem;">
      <input
        type="text"
        id="sections-search-input"
        placeholder="Search scheduled sections by code, room, or instructor name..."
        value="${e.searchQuery}"
        class="modal-form-input"
        style="max-width: 24rem;"
      />
    </div>
    <div class="table-wrapper" id="sections-table-container"></div>
  `;let n=t.querySelector(`#sections-search-input`);return n.oninput=n=>{e.searchQuery=n.target.value,v(t.querySelector(`#sections-table-container`))},v(t.querySelector(`#sections-table-container`)),t}function v(t){let n=e.searchQuery.toLowerCase(),r=e.sections.filter(e=>e.course_code.toLowerCase().includes(n)||e.course_title.toLowerCase().includes(n)||e.faculty_name.toLowerCase().includes(n)||e.room_number.toLowerCase().includes(n));if(t.innerHTML=``,r.length===0){t.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No scheduled sections registered.</p>`;return}let i=document.createElement(`table`);i.className=`data-table`,i.innerHTML=`
    <thead>
      <tr>
        <th>Section ID</th>
        <th>Course</th>
        <th>Instructor</th>
        <th>Room</th>
        <th>Day</th>
        <th>Time Slot</th>
        <th style="text-align: center;">Semester</th>
        <th style="text-align: center;">Actions</th>
      </tr>
    </thead>
    <tbody id="sections-rows"></tbody>
  `;let a=i.querySelector(`#sections-rows`);r.forEach(e=>{let t=document.createElement(`tr`);t.innerHTML=`
      <td class="font-mono-tag">${e.id}</td>
      <td>
        <div style="font-weight: 600; color: var(--slate-800);">${e.course_code}</div>
        <div style="font-size: 0.75rem; color: var(--slate-400); font-weight: 500;">${e.course_title}</div>
      </td>
      <td style="font-weight: 500;">${e.faculty_name}</td>
      <td class="font-mono-tag" style="font-size: 0.75rem;">${e.room_number}</td>
      <td>
        <span class="badge badge-info">${e.day_of_week}</span>
      </td>
      <td style="font-weight: 600; color: var(--slate-600);">${e.time_slot}</td>
      <td style="text-align: center; font-weight: 700; color: var(--slate-400);">${e.semester_code}</td>
      <td style="text-align: center;" id="action-cell-${e.id}"></td>
    `;let n=document.createElement(`button`);n.className=`btn btn-secondary`,n.style.padding=`0.25rem 0.5rem`,n.style.fontSize=`0.75rem`,n.style.marginRight=`0.375rem`,n.innerText=`Edit`,n.onclick=()=>y(e);let r=document.createElement(`button`);r.className=`btn btn-danger`,r.style.padding=`0.25rem 0.5rem`,r.style.fontSize=`0.75rem`,r.innerText=`Delete`,r.onclick=()=>x(e.id);let i=t.querySelector(`#action-cell-${e.id}`);i.appendChild(n),i.appendChild(r),a.appendChild(t)}),t.appendChild(i)}function y(t){e.modal.open=!0,e.modal.data=t,e.modal.type=e.activeTab,b()}function b(){let r=document.getElementById(`crud-modal`);if(r&&r.remove(),!e.modal.open)return;let i=e.modal.data!==null,a=e.modal.data,o=e.modal.type;r=document.createElement(`div`),r.id=`crud-modal`,r.className=`modal-overlay`;let s=``;o===`students`?s=`
      <div class="form-group">
        <label class="modal-form-label">Full Name</label>
        <input type="text" id="m-name" required value="${i?a.name:``}" class="modal-form-input" />
      </div>
      <div class="form-group">
        <label class="modal-form-label">Email Address</label>
        <input type="email" id="m-email" required value="${i?a.email:``}" class="modal-form-input" />
      </div>
      ${i?``:`
      <div class="form-group">
        <label class="modal-form-label">Default Password</label>
        <input type="password" id="m-password" required value="" class="modal-form-input" />
      </div>
      `}
      <div class="flex" style="gap: 1rem; margin-bottom: 1.25rem;">
        <div class="flex-1">
          <label class="modal-form-label">Reg Number</label>
          <input type="text" id="m-reg" required placeholder="REG-2026-XXX" value="${i?a.student_reg_no:``}" class="modal-form-input" />
        </div>
        <div class="flex-1">
          <label class="modal-form-label">Batch Year</label>
          <input type="number" id="m-batch" required value="${i?a.batch_year:new Date().getFullYear()}" class="modal-form-input" />
        </div>
      </div>
      <div class="form-group">
        <label class="modal-form-label">Active Semester (1-8)</label>
        <select id="m-semester" class="modal-form-select">
          ${[1,2,3,4,5,6,7,8].map(e=>`<option value="${e}" ${i&&a.current_semester===e?`selected`:``}>Semester ${e}</option>`).join(``)}
        </select>
      </div>
    `:o===`faculty`?s=`
      <div class="form-group">
        <label class="modal-form-label">Advisor Name</label>
        <input type="text" id="m-name" required value="${i?a.name:``}" class="modal-form-input" />
      </div>
      <div class="form-group">
        <label class="modal-form-label">Email Address</label>
        <input type="email" id="m-email" required value="${i?a.email:``}" class="modal-form-input" />
      </div>
      ${i?``:`
      <div class="form-group">
        <label class="modal-form-label">Default Password</label>
        <input type="password" id="m-password" required value="" class="modal-form-input" />
      </div>
      `}
      <div class="flex" style="gap: 1rem; margin-bottom: 1.25rem;">
        <div class="flex-1">
          <label class="modal-form-label">Designation</label>
          <select id="m-designation" class="modal-form-select">
            ${[`Professor`,`Associate Professor`,`Assistant Professor`,`Senior Lecturer`,`Lecturer`].map(e=>`
              <option value="${e}" ${i&&a.designation===e?`selected`:``}>${e}</option>
            `).join(``)}
          </select>
        </div>
        <div class="flex-1">
          <label class="modal-form-label">Office Room</label>
          <input type="text" id="m-room" required placeholder="Room-XXX" value="${i?a.office_room:``}" class="modal-form-input" />
        </div>
      </div>
    `:o===`courses`?s=`
      <div class="flex" style="gap: 1rem; margin-bottom: 1.25rem;">
        <div class="flex-1">
          <label class="modal-form-label">Course Code</label>
          <input type="text" id="m-code" required placeholder="CSE-311" value="${i?a.course_code:``}" class="modal-form-input" />
        </div>
        <div class="flex-1">
          <label class="modal-form-label">Credits</label>
          <select id="m-credits" class="modal-form-select">
            ${[1,1.5,3,4].map(e=>`<option value="${e}" ${i&&parseFloat(a.credits)===e?`selected`:``}>${e} Cr.</option>`).join(``)}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="modal-form-label">Course Title</label>
        <input type="text" id="m-title" required value="${i?a.title:``}" class="modal-form-input" />
      </div>
      <div class="form-group">
        <label class="modal-form-label">Prerequisite Course</label>
        <select id="m-prereq" class="modal-form-select">
          <option value="">None — Direct Entry</option>
          ${e.courses.filter(e=>!i||e.id!==a.id).map(e=>`<option value="${e.id}" ${i&&a.prerequisite_id===e.id?`selected`:``}>${e.course_code} - ${e.title}</option>`).join(``)}
        </select>
      </div>
    `:o===`sections`&&(s=`
      <div class="form-group">
        <label class="modal-form-label">Course Catalog Select</label>
        <select id="m-course-id" required class="modal-form-select">
          ${e.courses.map(e=>`<option value="${e.id}" ${i&&a.course_id===e.id?`selected`:``}>${e.course_code} - ${e.title}</option>`).join(``)}
        </select>
      </div>
      <div class="form-group">
        <label class="modal-form-label">Faculty Instructor Select</label>
        <select id="m-faculty-id" required class="modal-form-select">
          ${e.faculty.map(e=>`<option value="${e.id}" ${i&&a.faculty_id===e.id?`selected`:``}>${e.name} (${e.designation})</option>`).join(``)}
        </select>
      </div>
      <div class="flex" style="gap: 1rem; margin-bottom: 1.25rem;">
        <div class="flex-1">
          <label class="modal-form-label">Semester Code</label>
          <input type="text" id="m-semester-code" required placeholder="Summer2026" value="${i?a.semester_code:`Summer2026`}" class="modal-form-input" />
        </div>
        <div class="flex-1">
          <label class="modal-form-label">Room Allocation</label>
          <input type="text" id="m-room" required placeholder="Room-102 or Lab-3" value="${i?a.room_number:``}" class="modal-form-input" />
        </div>
      </div>
      <div class="flex" style="gap: 1rem; margin-bottom: 1.25rem;">
        <div class="flex-1">
          <label class="modal-form-label">Day of Week</label>
          <select id="m-day" class="modal-form-select">
            ${[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`].map(e=>`
              <option value="${e}" ${i&&a.day_of_week===e?`selected`:``}>${e}</option>
            `).join(``)}
          </select>
        </div>
        <div class="flex-1">
          <label class="modal-form-label">Time Slot</label>
          <input type="text" id="m-time" required placeholder="e.g. 09:00-10:30" value="${i?a.time_slot:`09:00-10:30`}" class="modal-form-input" />
        </div>
      </div>
    `),r.innerHTML=`
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title">
          ${i?`Edit Profile details`:`Add New Entry`} - <span style="text-transform: capitalize; color: var(--primary);">${o.slice(0,-1)}</span>
        </h3>
        <button id="modal-close-btn" class="modal-close-btn">
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <form id="modal-form" class="modal-body">
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${s}
        </div>
        
        <div class="modal-footer" style="margin-top: 1.5rem; margin-left: -1.5rem; margin-right: -1.5rem; margin-bottom: -1rem;">
          <button type="button" id="modal-cancel-btn" class="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn btn-primary">
            ${i?`Save Updates`:`Add Item`}
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(r);let c=()=>{e.modal.open=!1,e.modal.data=null,r.remove()};document.getElementById(`modal-close-btn`).onclick=c,document.getElementById(`modal-cancel-btn`).onclick=c,document.getElementById(`modal-form`).onsubmit=async e=>{e.preventDefault();let r=`/admin/${o}`,s=i?`PUT`:`POST`;i&&(r+=`/${a.id}`);let l={};o===`students`?(l={name:document.getElementById(`m-name`).value,email:document.getElementById(`m-email`).value,student_reg_no:document.getElementById(`m-reg`).value,batch_year:parseInt(document.getElementById(`m-batch`).value)||2026,current_semester:parseInt(document.getElementById(`m-semester`).value)||1},i||(l.password=document.getElementById(`m-password`).value)):o===`faculty`?(l={name:document.getElementById(`m-name`).value,email:document.getElementById(`m-email`).value,designation:document.getElementById(`m-designation`).value,office_room:document.getElementById(`m-room`).value},i||(l.password=document.getElementById(`m-password`).value)):o===`courses`?l={course_code:document.getElementById(`m-code`).value,title:document.getElementById(`m-title`).value,credits:parseFloat(document.getElementById(`m-credits`).value)||3,prerequisite_id:document.getElementById(`m-prereq`).value||null}:o===`sections`&&(l={course_id:parseInt(document.getElementById(`m-course-id`).value),faculty_id:parseInt(document.getElementById(`m-faculty-id`).value),semester_code:document.getElementById(`m-semester-code`).value,room_number:document.getElementById(`m-room`).value,day_of_week:document.getElementById(`m-day`).value,time_slot:document.getElementById(`m-time`).value});try{n((await t(r,{method:s,body:l})).message||`Saved successfully!`),c(),L()}catch(e){console.error(e),n(e.message||`Error occurred. Verify parameters.`,!0)}}}async function x(r){if(window.confirm(`Are you absolutely sure you want to delete this item? This action is permanent and may break relational records.`))try{n((await t(`/admin/${e.activeTab}/${r}`,{method:`DELETE`})).message||`Item deleted successfully.`),L()}catch(e){console.error(e),n(e.message||`Failed to delete the selected item.`,!0)}}function S(){let t=document.createElement(`div`);t.className=`dashboard-layout`,t.style.flexDirection=`column`,t.appendChild(i());let n=document.createElement(`div`);n.className=`content-wrapper`,n.style.flex=`1`,n.style.display=`flex`,n.style.flexDirection=`column`,n.style.overflowY=`auto`;let r=document.createElement(`div`);r.className=`flex justify-between items-center`,r.style.marginBottom=`2rem`,r.innerHTML=`
    <div>
      <h1 style="font-size: 1.875rem; font-weight: 800; color: var(--slate-800); text-transform: uppercase;">Registration & Academic Portal</h1>
      <p style="font-size: 0.875rem; color: var(--slate-500); margin-top: 0.25rem;">Enroll in weekly schedules, view transcripts, and manage your degree course routine.</p>
    </div>
  `;let a=document.createElement(`div`);a.className=`tab-container`,[{id:`register`,label:`Course Catalog`},{id:`schedule`,label:`My Class Routine`},{id:`transcript`,label:`Grade Sheet`}].forEach(t=>{let n=document.createElement(`button`);n.className=`tab-btn ${e.activeStudentTab===t.id?`active`:``}`,n.innerText=t.label,n.onclick=()=>{e.activeStudentTab=t.id,e.searchQuery=``,L()},a.appendChild(n)}),r.appendChild(a),n.appendChild(r);let o=document.createElement(`div`);return o.style.flex=`1`,n.appendChild(o),t.appendChild(n),C(o),t}async function C(r){try{e.mySchedule=await t(`/courses/schedule/${e.user.id}`),e.activeStudentTab===`register`?(e.sections=await t(`/courses/available`),r.appendChild(w())):e.activeStudentTab===`schedule`?r.appendChild(O()):e.activeStudentTab===`transcript`&&(e.transcript=await t(`/courses/transcript/${e.user.id}`),r.appendChild(k()))}catch(e){n(e.message,!0)}}function w(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
      <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800);">Available Department Offerings</h2>
      <input
        type="text"
        id="catalog-search"
        placeholder="Search course code or title..."
        value="${e.searchQuery}"
        class="modal-form-input"
        style="max-width: 16rem;"
      />
    </div>
    <div class="table-wrapper" id="catalog-table-container"></div>
  `;let n=t.querySelector(`#catalog-search`);return n.oninput=n=>{e.searchQuery=n.target.value,T(t.querySelector(`#catalog-table-container`))},T(t.querySelector(`#catalog-table-container`)),t}function T(t){let n=e.searchQuery.toLowerCase(),r=e.sections.filter(e=>e.course_code.toLowerCase().includes(n)||e.course_title.toLowerCase().includes(n));if(t.innerHTML=``,r.length===0){t.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No class sections scheduled for this term.</p>`;return}let i=document.createElement(`table`);i.className=`data-table`,i.innerHTML=`
    <thead>
      <tr>
        <th>Code</th>
        <th>Course Title</th>
        <th style="text-align: center;">Credits</th>
        <th>Faculty Advisor</th>
        <th>Routine Slot</th>
        <th>Room</th>
        <th style="text-align: center;">Capacity</th>
        <th style="text-align: center;">Action</th>
      </tr>
    </thead>
    <tbody id="catalog-rows"></tbody>
  `;let a=i.querySelector(`#catalog-rows`);r.forEach(t=>{let n=e.mySchedule.some(e=>e.section_id===t.section_id),r=t.enrolled_count>=t.capacity,i=document.createElement(`tr`);i.innerHTML=`
      <td style="font-weight: 700; color: var(--primary);">${t.course_code}</td>
      <td style="font-weight: 600; color: var(--slate-800);">${t.course_title}</td>
      <td style="text-align: center;">${t.credits} Cr.</td>
      <td style="font-weight: 500;">${t.faculty_name}</td>
      <td>
        <span class="badge badge-info" style="margin-right: 0.5rem;">${t.day_of_week}</span>
        <span style="font-weight: 600; color: var(--slate-500);">${t.time_slot}</span>
      </td>
      <td class="font-mono-tag" style="font-size: 0.75rem;">${t.room_number}</td>
      <td style="text-align: center;">
        <span class="badge ${r?`badge-danger`:`badge-info`}">
          ${t.enrolled_count}/${t.capacity||40}
        </span>
      </td>
      <td style="text-align: center;" id="enroll-cell-${t.section_id}"></td>
    `;let o=i.querySelector(`#enroll-cell-${t.section_id}`);if(n){let e=document.createElement(`button`);e.className=`btn btn-danger`,e.style.padding=`0.375rem 0.75rem`,e.style.fontSize=`0.75rem`,e.innerText=`Drop Course`,e.onclick=()=>D(t.section_id),o.appendChild(e)}else{let e=document.createElement(`button`);e.disabled=r,e.className=r?`btn btn-secondary`:`btn btn-primary`,e.style.padding=`0.375rem 0.75rem`,e.style.fontSize=`0.75rem`,e.innerText=r?`Full Slot`:`Enroll Class`,e.onclick=()=>E(t.section_id),o.appendChild(e)}a.appendChild(i)}),t.appendChild(i)}async function E(r){try{n((await t(`/courses/enroll`,{method:`POST`,body:{student_id:e.user.id,section_id:r}})).message||`Enrolled successfully!`),L()}catch(e){n(e.message,!0)}}async function D(r){if(window.confirm(`Are you sure you want to drop this class section? This will delete any recorded grades for this session.`))try{n((await t(`/courses/drop`,{method:`POST`,body:{student_id:e.user.id,section_id:r}})).message||`Dropped section successfully.`),L()}catch(e){n(e.message,!0)}}function O(){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
    <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 1rem;">My Class Timetable (${e.mySchedule.length} Courses Enrolled)</h2>
    <div id="timetable-container"></div>
  `;let n=t.querySelector(`#timetable-container`);if(e.mySchedule.length===0)n.innerHTML=`
      <div style="text-align: center; padding: 2rem 0;">
        <p style="font-size: 0.875rem; color: var(--slate-400); margin-bottom: 1rem;">You are not registered in any class sections for this semester.</p>
        <button id="go-to-catalog" class="btn btn-primary">
          Go to Course Catalog
        </button>
      </div>
    `,n.querySelector(`#go-to-catalog`).onclick=()=>{e.activeStudentTab=`register`,L()};else{let t=document.createElement(`table`);t.className=`data-table`,t.innerHTML=`
      <thead>
        <tr>
          <th>Day</th>
          <th>Time Slot</th>
          <th>Course</th>
          <th>Credits</th>
          <th>Instructor</th>
          <th>Room Location</th>
          <th style="text-align: center;">Action</th>
        </tr>
      </thead>
      <tbody id="timetable-rows"></tbody>
    `;let r=t.querySelector(`#timetable-rows`);e.mySchedule.forEach(e=>{let t=document.createElement(`tr`);t.innerHTML=`
        <td style="font-weight: 800; color: var(--slate-800);">
          <span class="badge badge-info">${e.day_of_week}</span>
        </td>
        <td style="font-weight: 600; color: var(--slate-600);">${e.time_slot}</td>
        <td>
          <div style="font-weight: 700; color: var(--slate-800);">${e.course_code}</div>
          <div style="font-size: 0.75rem; color: var(--slate-400); font-weight: 500;">${e.course_title}</div>
        </td>
        <td>${e.credits} Credits</td>
        <td style="font-weight: 500;">${e.faculty_name}</td>
        <td class="font-mono-tag" style="font-size: 0.75rem;">${e.room_number}</td>
        <td style="text-align: center;" id="drop-cell-${e.section_id}"></td>
      `;let n=document.createElement(`button`);n.className=`btn btn-danger`,n.style.padding=`0.25rem 0.5rem`,n.style.fontSize=`0.75rem`,n.innerText=`Drop`,n.onclick=()=>D(e.section_id),t.querySelector(`#drop-cell-${e.section_id}`).appendChild(n),r.appendChild(t)}),n.appendChild(t)}return t}function k(){let t=document.createElement(`div`);t.className=`space-y-6`;let n=Array.from(new Set(e.transcript.records.map(e=>e.semester_code))).length||1;t.innerHTML=`
    <div class="grid grid-cols-4" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
      <div class="stat-card">
        <p class="stat-card-title">Cumulative CGPA</p>
        <p class="stat-card-value" style="color: var(--primary);">${e.transcript.cgpa}</p>
      </div>
      <div class="stat-card">
        <p class="stat-card-title">Credits Completed</p>
        <p class="stat-card-value" style="color: var(--success);">${e.transcript.completedCredits} Cr.</p>
      </div>
      <div class="stat-card">
        <p class="stat-card-title">Registered Semesters</p>
        <p class="stat-card-value" style="color: var(--warning);">${n}</p>
      </div>
    </div>

    <div class="card" style="margin-top: 1.5rem;">
      <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 1rem;">Official Academic Grade Sheet</h2>
      <div class="table-wrapper" id="transcript-table-container"></div>
    </div>
  `;let r=t.querySelector(`#transcript-table-container`);if(e.transcript.records.length===0)r.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No academic grades published in this registry.</p>`;else{let t=document.createElement(`table`);t.className=`data-table`,t.innerHTML=`
      <thead>
        <tr>
          <th>Semester</th>
          <th>Code</th>
          <th>Course Title</th>
          <th style="text-align: center;">Credits</th>
          <th style="text-align: center;">Mid Marks (40)</th>
          <th style="text-align: center;">Final Marks (60)</th>
          <th style="text-align: center;">Grade Points</th>
          <th style="text-align: center;">Letter Grade</th>
        </tr>
      </thead>
      <tbody id="transcript-rows"></tbody>
    `;let n=t.querySelector(`#transcript-rows`);e.transcript.records.forEach(e=>{let t=`0.00`;e.letter_grade===`A`?t=`4.00`:e.letter_grade===`B`?t=`3.00`:e.letter_grade===`C`&&(t=`2.00`);let r=document.createElement(`tr`);r.innerHTML=`
        <td style="font-weight: 800; color: var(--slate-450);">${e.semester_code}</td>
        <td style="font-weight: 700; color: var(--primary);">${e.course_code}</td>
        <td style="font-weight: 600; color: var(--slate-800);">${e.course_title}</td>
        <td style="text-align: center;">${e.credits} Cr.</td>
        <td style="text-align: center;" class="font-mono-tag">${e.mid_marks===null?`—`:e.mid_marks}</td>
        <td style="text-align: center;" class="font-mono-tag">${e.final_marks===null?`—`:e.final_marks}</td>
        <td style="text-align: center; font-weight: 700;">${t}</td>
        <td style="text-align: center;">
          <span class="badge ${e.letter_grade===`F`?`badge-danger`:`badge-success`}">${e.letter_grade||`F`}</span>
        </td>
      `,n.appendChild(r)}),r.appendChild(t)}return t}function A(){let e=document.createElement(`div`);e.className=`dashboard-layout`,e.style.flexDirection=`column`,e.appendChild(i());let t=document.createElement(`div`);t.className=`content-wrapper`,t.style.flex=`1`,t.style.display=`flex`,t.style.flexDirection=`column`,t.style.overflowY=`auto`;let n=document.createElement(`div`);n.className=`flex justify-between items-center`,n.style.marginBottom=`1.5rem`,n.innerHTML=`
    <div>
      <h1 style="font-size: 1.875rem; font-weight: 800; color: var(--slate-800); text-transform: uppercase;">Faculty Advising Gateway</h1>
      <p style="font-size: 0.875rem; color: var(--slate-500); margin-top: 0.25rem;">Select assigned class routines, record daily attendance, evaluate marks, and monitor performance graphs.</p>
    </div>
  `;let r=document.createElement(`div`);r.className=`flex items-center`,r.style.backgroundColor=`white`,r.style.padding=`0.5rem`,r.style.border=`1px solid var(--slate-200)`,r.style.borderRadius=`var(--radius-2xl)`,r.style.boxShadow=`var(--shadow-sm)`,r.innerHTML=`
    <label style="font-size: 0.75rem; font-weight: 700; color: var(--slate-400); text-transform: uppercase; margin-left: 0.5rem; margin-right: 0.5rem;">Class Section</label>
    <select id="faculty-section-select" class="modal-form-select" style="border: none; width: auto; font-weight: 600; cursor: pointer;"></select>
  `,n.appendChild(r),t.appendChild(n);let a=document.createElement(`div`);a.id=`faculty-subtabs`,t.appendChild(a);let o=document.createElement(`div`);return o.style.flex=`1`,t.appendChild(o),e.appendChild(t),j(r.querySelector(`#faculty-section-select`),a,o),e}async function j(r,i,a){try{if(e.sections=await t(`/courses/faculty/${e.user.id}`),r.innerHTML=``,e.sections.length===0){r.innerHTML=`<option value="">No Assigned Routines</option>`,a.innerHTML=`
        <div style="text-align: center; padding: 3rem 0; font-weight: 700; color: var(--slate-400); background-color: white; border: 1px solid var(--slate-100); border-radius: var(--radius-2xl);">
          No class sections assigned to your advisory profile for this term.
        </div>
      `;return}e.sections.forEach(e=>{let t=document.createElement(`option`);t.value=e.section_id,t.innerText=`${e.course_code} — Room ${e.room_number} (${e.day_of_week} ${e.time_slot})`,r.appendChild(t)}),e.selectedSection||=e.sections[0].section_id,r.value=e.selectedSection,r.onchange=t=>{e.selectedSection=t.target.value,M(a)},i.className=`tab-container`,i.style.marginBottom=`1.5rem`,i.innerHTML=``,[{id:`grades`,label:`Grade Registry`},{id:`attendance`,label:`Class Attendance`},{id:`analytics`,label:`Performance Analytics`}].forEach(t=>{let n=document.createElement(`button`);n.className=`tab-btn ${e.activeSubTab===t.id?`active`:``}`,n.innerText=t.label,n.onclick=()=>{e.activeSubTab=t.id,L()},i.appendChild(n)}),M(a)}catch(e){n(e.message,!0)}}async function M(r){r.innerHTML=`<div style="text-align: center; padding: 2rem 0; font-weight: 600; color: var(--slate-500);" class="animate-pulse">Syncing class records...</div>`;try{e.roster=await t(`/courses/roster/${e.selectedSection}`),e.attendanceReport=await t(`/courses/attendance/${e.selectedSection}`),e.analytics=await t(`/courses/analytics/${e.selectedSection}`),r.innerHTML=``,e.activeSubTab===`grades`?r.appendChild(N()):e.activeSubTab===`attendance`?r.appendChild(P()):e.activeSubTab===`analytics`&&r.appendChild(I())}catch(e){n(e.message,!0)}}function N(){let r=document.createElement(`div`);r.className=`card`,r.innerHTML=`
    <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 1rem;">Student Marks Records (${e.roster.length} Enrolled)</h3>
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th style="width: 9rem;">Mid Marks (Max 40)</th>
            <th style="width: 9rem;">Final Marks (Max 60)</th>
            <th style="text-align: center; width: 7rem;">Letter Grade</th>
            <th style="text-align: center; width: 7rem;">Action</th>
          </tr>
        </thead>
        <tbody id="grades-rows"></tbody>
      </table>
    </div>
  `;let i=r.querySelector(`#grades-rows`);return e.roster.forEach((r,a)=>{let o=document.createElement(`tr`);o.innerHTML=`
      <td style="font-weight: 600; color: var(--slate-800);">${r.student_name}</td>
      <td>
        <input type="number" id="mid-${r.enrollment_id}" max="40" min="0" step="0.5" value="${r.mid_marks===null?``:r.mid_marks}" class="modal-form-input" style="width: 6rem;" />
      </td>
      <td>
        <input type="number" id="final-${r.enrollment_id}" max="60" min="0" step="0.5" value="${r.final_marks===null?``:r.final_marks}" class="modal-form-input" style="width: 6rem;" />
      </td>
      <td style="text-align: center;">
        <span class="badge ${r.letter_grade===`F`?`badge-danger`:`badge-success`}">
          ${r.letter_grade||`F`}
        </span>
      </td>
      <td style="text-align: center;" id="save-cell-${r.enrollment_id}"></td>
    `;let s=document.createElement(`button`);s.className=`btn btn-primary`,s.style.padding=`0.375rem 0.75rem`,s.style.fontSize=`0.75rem`,s.innerText=`Save`,s.onclick=async()=>{let i=parseFloat(document.getElementById(`mid-${r.enrollment_id}`).value)||0,o=parseFloat(document.getElementById(`final-${r.enrollment_id}`).value)||0;try{let s=await t(`/courses/grade`,{method:`PUT`,body:{enrollment_id:r.enrollment_id,mid_marks:i,final_marks:o}});n(s.message||`Saved successfully!`),e.roster[a].mid_marks=i,e.roster[a].final_marks=o,e.roster[a].letter_grade=s.grade,L()}catch(e){n(e.message||`Failed to update grades.`,!0)}},o.querySelector(`#save-cell-${r.enrollment_id}`).appendChild(s),i.appendChild(o)}),r}function P(){let t=document.createElement(`div`);t.className=`space-y-6`,t.innerHTML=`
    <div class="flex justify-between items-center card" style="padding: 1rem;">
      <div class="flex items-center space-x-3">
        <label style="font-size: 0.75rem; font-weight: 700; color: var(--slate-400); text-transform: uppercase;">Roll Date</label>
        <input type="date" id="att-date-picker" value="${e.attendanceDate}" class="modal-form-input" style="width: auto; cursor: pointer;" />
      </div>
      
      <button id="toggle-att-views" class="btn btn-secondary">
        ${e.viewAttendanceLog?`Take Attendance Checklist`:`View Cumulative Attendance Report`}
      </button>
    </div>
    
    <div id="attendance-sub-body" style="margin-top: 1.5rem"></div>
  `;let n=t.querySelector(`#att-date-picker`);n.onchange=t=>{e.attendanceDate=t.target.value};let r=t.querySelector(`#toggle-att-views`);return r.onclick=()=>{e.viewAttendanceLog=!e.viewAttendanceLog,F(t.querySelector(`#attendance-sub-body`)),r.innerText=e.viewAttendanceLog?`Take Attendance Checklist`:`View Cumulative Attendance Report`},F(t.querySelector(`#attendance-sub-body`)),t}function F(r){if(r.innerHTML=``,e.viewAttendanceLog){let t=document.createElement(`div`);t.className=`card`,t.innerHTML=`
      <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 0.5rem;">Class Attendance Sheet</h3>
      <p style="font-size: 0.75rem; color: var(--slate-400); margin-bottom: 1.5rem;">Total lectures conducted this term: <span style="font-weight: 700; color: var(--primary);">${e.attendanceReport.totalSessions} Sessions</span></p>
      <div class="table-wrapper" id="att-report-table-wrap"></div>
    `;let n=t.querySelector(`#att-report-table-wrap`);if(e.attendanceReport.records.length===0)n.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No attendance sessions registered for this section.</p>`;else{let t=document.createElement(`table`);t.className=`data-table`,t.innerHTML=`
        <thead>
          <tr>
            <th>Student Name</th>
            <th style="text-align: center;">Sessions Present</th>
            <th style="text-align: center;">Total Classes</th>
            <th style="text-align: center;">Attendance Rate</th>
            <th style="text-align: center;">Status Clear</th>
          </tr>
        </thead>
        <tbody id="att-report-rows"></tbody>
      `;let r=t.querySelector(`#att-report-rows`);e.attendanceReport.records.forEach(t=>{let n=e.attendanceReport.totalSessions>0?Math.round(t.present_count/e.attendanceReport.totalSessions*100):0,i=n<75,a=document.createElement(`tr`);a.innerHTML=`
          <td style="font-weight: 600; color: var(--slate-800);">${t.student_name}</td>
          <td style="text-align: center; font-weight: 700;">${t.present_count}</td>
          <td style="text-align: center;">${e.attendanceReport.totalSessions}</td>
          <td style="text-align: center; font-weight: 800; color: ${i?`var(--danger)`:`var(--success)`};">${n}%</td>
          <td style="text-align: center;">
            <span class="badge ${i?`badge-danger`:`badge-success`}">
              ${i?`Attendance Short`:`Satisfactory`}
            </span>
          </td>
        `,r.appendChild(a)}),n.appendChild(t)}r.appendChild(t)}else{let i=document.createElement(`form`);i.className=`card`;let a=e.roster.map(e=>({student_id:e.student_id,student_name:e.student_name,status:`Present`}));i.innerHTML=`
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800);">Roll Checklist (${a.length} Students)</h3>
        <p style="font-size: 0.75rem; color: var(--slate-400); font-weight: 700; text-transform: uppercase;">Toggle badge status labels to mark Present/Absent</p>
      </div>
      <div class="table-wrapper" id="checklist-table-wrap"></div>
      <div style="display: flex; justify-content: flex-end; margin-top: 1.5rem;">
        <button type="submit" class="btn btn-success">
          Submit Daily Attendance Sheet
        </button>
      </div>
    `;let o=i.querySelector(`#checklist-table-wrap`);if(a.length===0)o.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center; padding: 1.5rem 0;">No students are registered in this section.</p>`,i.querySelector(`button[type="submit"]`).className=`hidden`;else{let e=document.createElement(`table`);e.className=`data-table`,e.innerHTML=`
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th style="text-align: center;">Admittance Status</th>
          </tr>
        </thead>
        <tbody id="checklist-rows"></tbody>
      `;let t=e.querySelector(`#checklist-rows`);a.forEach((e,n)=>{let r=document.createElement(`tr`);r.innerHTML=`
          <td class="font-mono-tag" style="font-size: 0.75rem;">${e.student_id}</td>
          <td style="font-weight: 600; color: var(--slate-800);">${e.student_name}</td>
          <td style="text-align: center;" id="toggle-cell-${e.student_id}"></td>
        `;let i=document.createElement(`button`);i.type=`button`,i.className=`btn btn-success`,i.style.padding=`0.375rem 1rem`,i.style.fontSize=`0.75rem`,i.style.borderRadius=`var(--radius-full)`,i.innerText=`Present`,i.onclick=()=>{a[n].status=a[n].status===`Present`?`Absent`:`Present`,i.innerText=a[n].status,i.className=`btn ${a[n].status===`Present`?`btn-success`:`btn-danger`}`,i.style.borderRadius=`var(--radius-full)`,i.style.padding=`0.375rem 1rem`},r.querySelector(`#toggle-cell-${e.student_id}`).appendChild(i),t.appendChild(r)}),o.appendChild(e)}i.onsubmit=async r=>{r.preventDefault();try{n((await t(`/courses/attendance`,{method:`POST`,body:{section_id:e.selectedSection,date:e.attendanceDate,records:a.map(e=>({student_id:e.student_id,status:e.status}))}})).message||`Attendance registered successfully!`),e.attendanceReport=await t(`/courses/attendance/${e.selectedSection}`),e.viewAttendanceLog=!0,L()}catch(e){n(e.message||`Failed to submit attendance checklist.`,!0)}},r.appendChild(i)}}function I(){let t=document.createElement(`div`);t.className=`space-y-6`;let n=e.analytics.metrics,r=e.analytics.distribution;t.innerHTML=`
    <!-- metrics summary cards -->
    <div class="grid grid-cols-4">
      <div class="stat-card">
        <p class="stat-card-title">Class Average Marks</p>
        <p class="stat-card-value" style="color: var(--primary);">${n.class_average}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-card-title">Highest Score Boundary</p>
        <p class="stat-card-value" style="color: var(--success);">${n.class_high}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-card-title">Lowest Score Boundary</p>
        <p class="stat-card-value" style="color: var(--danger);">${n.class_low}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-card-title">Students Graded</p>
        <p class="stat-card-value" style="color: var(--indigo);">${n.enrolled_count}</p>
      </div>
    </div>

    <!-- Custom CSS bar graph -->
    <div class="card" style="margin-top: 1.5rem">
      <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--slate-800); margin-bottom: 1.5rem;">Grade Distribution Chart</h3>
      <div id="analytics-chart-container"></div>
    </div>
  `;let i=t.querySelector(`#analytics-chart-container`);if(n.enrolled_count===0)i.innerHTML=`<p style="font-size: 0.875rem; color: var(--slate-400); text-align: center;">No grades submitted to compute grade frequencies.</p>`;else{let e=document.createElement(`div`);e.style.display=`flex`,e.style.flexDirection=`column`,e.style.gap=`1rem`,[`A`,`B`,`C`,`F`].forEach(t=>{let i=r[t]||0,a=n.enrolled_count>0?Math.round(i/n.enrolled_count*100):0,o=document.createElement(`div`);o.className=`chart-row`,o.innerHTML=`
        <span class="chart-label">Grade ${t}</span>
        <div class="chart-bar-bg">
          <div class="chart-bar-fill ${t}" style="width: ${a}%"></div>
          ${a>5?`<span class="chart-overlay-text">${i} Students (${a}%)</span>`:``}
        </div>
        ${a<=5?`<span class="chart-fallback-text">${i} (${a}%)</span>`:``}
      `,e.appendChild(o)}),i.appendChild(e)}return t}function L(){let t=document.getElementById(`root`);t.innerHTML=``,r(),e.user?e.user.role===`admin`?t.appendChild(s()):e.user.role===`student`?t.appendChild(S()):e.user.role===`faculty`&&t.appendChild(A()):o()}window.onload=L,window.checkAuthAndRoute=L,window.state=e;