// Events Data (from user-provided list)
const rawEventsData = [
    {
        title: "Inauguration of Mobile Application Development Club",
        description: "Launch of the MAD Club with faculty coordinators and student leaders.\nOrganized by: MAD Club",
        date: new Date("2024-12-20T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "Not specified",
        category: "club",
        status: "completed",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/Inauguration-of-MAD-Club-768x512.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL0luYXVndXJhdGlvbi1vZi1NQUQtQ2x1Yi03Njh4NTEyLmpwZWciLCJpYXQiOjE3NTkyMTc4NzYsImV4cCI6MjA3NDU3Nzg3Nn0.bed7CZrvvl58dwFQzUaEB31UY_U2s0cb1j_YvBc3WSU",
        attendees: null,
        rating: null,
    },
    {
        title: "Training Session 1.0 in Mobile Application Development",
        description: "Introductory hands-on session on mobile app development concepts.\nOrganized by: MAD Club",
        date: new Date("2025-03-07T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "Not specified",
        category: "training",
        status: "completed",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/Training-Session-1.0-on-MAD-4.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL1RyYWluaW5nLVNlc3Npb24tMS4wLW9uLU1BRC00LmpwZyIsImlhdCI6MTc1OTIxODA0OCwiZXhwIjoyMDc0NTc4MDQ4fQ.JCz5sllnONojkHrxlLD4cIgEt0wktD2kkwa4VveNEUw",
        attendees: null,
        rating: null,
    },
    {
        title: "Six Hours Appathon – APP – FUSION",
        description: "A six-hour coding marathon guided by Mr. Aarshad Devani, Senior Software Engineer at Storable India & Lead, Google Developer Groups Hyderabad.\nOrganized by: MAD Club",
        date: new Date("2025-05-10T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "6 hours",
        category: "hackathon",
        status: "completed",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/App-Fusion-9-670x300.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL0FwcC1GdXNpb24tOS02NzB4MzAwLmpwZWciLCJpYXQiOjE3NTkyMTgxMzUsImV4cCI6MjA3NDU3ODEzNX0.wmSxLqCr60HUD_C3orJGwIEb_VpzAX0-Qho-L2l6vVY",
        attendees: null,
        rating: null,
    },
    {
        title: "Training Session on Firebase Ignite",
        description: "Hands-on training session on Firebase tools and services. Resource Person: Mr. Abdul Rahman Siddiqui Mohammed (III CSE).\nOrganized by: MAD Club",
        date: new Date("2025-08-02T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "Not specified",
        category: "training",
        status: "completed",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/Training-Session-on-Firebase-Ignite-11.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL1RyYWluaW5nLVNlc3Npb24tb24tRmlyZWJhc2UtSWduaXRlLTExLmpwZyIsImlhdCI6MTc1OTIxODE4NSwiZXhwIjoyMDc0NTc4MTg1fQ.AjnyDlaCfOrHp2M8RNu-NzdTqwSdQI-1IqtWOCBIGXk",
        attendees: null,
        rating: null,
    },
    {
        title: "Digital Heist",
        description: "A coding and problem-solving event led by Abdul Rahman Siddiqui Mohammed (III CSE) and Hamza Noor (III CSE).\nOrganized by: MAD Club",
        date: new Date("2025-09-13T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "Not specified",
        category: "competition",
        status: "completed",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/Digital-Heist-11.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL0RpZ2l0YWwtSGVpc3QtMTEuanBnIiwiaWF0IjoxNzU5MjE4MjkwLCJleHAiOjIwNzQ1NzgyOTB9.5wMiWdinInQgC6y4vveMchej8jbjz2vGy4HqOj7afGM",
        attendees: null,
        rating: null,
    },
    {
        title: "Appathon – APP – FUSION",
        description: ".\nOrganized by: MAD Club",
        date: new Date("2025-10-00?T00:00:00Z"),
        location: "Lords Institute of Engineering & Technology",
        duration: "? hours",
        category: "hackathon",
        status: "upcoming",
        imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/events%20images/Gemini_Generated_Image_ednwktednwktednw.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJldmVudHMgaW1hZ2VzL0dlbWluaV9HZW5lcmF0ZWRfSW1hZ2VfZWRud2t0ZWRud2t0ZWRudy5wbmciLCJpYXQiOjE3NTkyNTI2MjMsImV4cCI6MTc2MTg0NDYyM30.DcN6STXi-s4rBLVtonkXW3KZS1m9Z3SqVqAeLOp6BkU",
        attendees: null,
        rating: null,
    },
];

const eventsData = (() => {
    const formatted = { upcoming: [], completed: [] };
    rawEventsData.forEach(ev => {
        const simplified = {
            title: ev.title,
            date: ev.date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            description: ev.description,
            image: ev.imageUrl
        };
        if (ev.status === 'completed' || ev.date < new Date()) {
            formatted.completed.push(simplified);
        } else {
            formatted.upcoming.push(simplified);
        }
    });
    return formatted;
})();

const rawLeadershipData = [
    // Faculty
    { name: "Dr. Ruhiat Sultana", role: "Faculty Coordinator", description: "Providing academic guidance and coordinating faculty support for the club.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Ruhiat_Mam.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvUnVoaWF0X01hbS5wbmciLCJpYXQiOjE3NTkyMzA1NTEsImV4cCI6MjA3NDU5MDU1MX0.CSShwZN6VvN9twnWWiUokOFP4Z-Y_NYCpHjttaEsYOc", category: "faculty", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    // Club leadership
    { name: "Mohammed Azaan", role: "Lead", description: "Team lead helping coordinate activities.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20143951.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0Mzk1MS5wbmciLCJpYXQiOjE3NTkyMjk4NTMsImV4cCI6MTc5MDc2NTg1M30.QmFhZLEGT8TTR3zRXIShfAhgBeg8jitgtAba-e1zgYU", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Mujtaba Armaan", role: "Co-Lead", description: "Co-leading initiatives and supporting the team.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144137.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDEzNy5wbmciLCJpYXQiOjE3NTkyMjk5MTEsImV4cCI6MTc5MDc2NTkxMX0.lcSi0SARLUqS-iBmhHKTfrPi4hwUuRZ1wLHbWlOPSs8", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Safoora Yasmeen", role: "Secretary", description: "Coordinating communications and records.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144210.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDIxMC5wbmciLCJpYXQiOjE3NTkyMzE1NjUsImV4cCI6MTc5MDc2NzU2NX0.FaFNifwEi5yCIHsDGwpQr-kgMOfDJL9DZo1SR_RiqUA", category: "club_leadership", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "MD Faizan Ahmed", role: "Execom Member", description: "Executive committee member supporting operations.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144106.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDEwNi5wbmciLCJpYXQiOjE3NTkyMjk3NzIsImV4cCI6MTc5MDc2NTc3Mn0.ptKjY4M1gBS8w9iqsiVJHvcIA_g435wJOh2lsQkj8IY", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Mustafa Imran", role: "Execom Member", description: "Executive committee member supporting strategy and execution.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144025.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDAyNS5wbmciLCJpYXQiOjE3NTkyNDg5NjQsImV4cCI6MTc5MDc4NDk2NH0.mJYoiXAd3PxLhd2qhX8VX2H8ZMUBQuL4VSIn4_HCJvc", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    // Group leads / members
    { name: "Syed Saad", role: "Event Co-ordinator", description: "Supporting event planning and coordination.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144548.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDU0OC5wbmciLCJpYXQiOjE3NTkyMzAwMDQsImV4cCI6MTc5MDc2NjAwNH0.yixPxlbO0bWyOUHK3BaXXvv3HhkoxbOaZf4ntuVlv0Y", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Talha Kaif", role: "Event Co-ordinator", description: "Supporting event operations and logistics.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144510.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDUxMC5wbmciLCJpYXQiOjE3NTkyMjk5ODIsImV4cCI6MTc5MDc2NTk4Mn0.4OKzaVThIpvTSkDdoWPy5C-47zoKA0zuKN9gpHddx4w", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Aslam Moinuddin", role: "Outreach Lead", description: "Leading partnerships and outreach activities.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144607.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDYwNy5wbmciLCJpYXQiOjE3NTkyMzAwMjMsImV4cCI6MTc5MDc2NjAyM30.WSOKJH9CjKXIv0v9Qha-XaT78C1cBnaUYyI-B8hoG38", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Shaista Fatima", role: "Design Lead", description: "Designing visuals and brand assets for the club.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144629.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDYyOS5wbmciLCJpYXQiOjE3NTkyMzAwNDAsImV4cCI6MTc5MDc2NjA0MH0.k2E4OS_JrhfeyYi0HjgT0I0wvJR_g6znT5iok42NfTs", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Abdul Rehman", role: "Tech Lead", description: "Leading technical initiatives and engineering best practices.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144258.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDI1OC5wbmciLCJpYXQiOjE3NTkyMjk0NjEsImV4cCI6MTc5MDc2NTQ2MX0.3VmAk0yBL-ucCTXj96BZRJeeCIsj09s5mNvYwndvsrE", category: "club_leadership", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Syed Wameez", role: "Event Manager", description: "Planning and executing events and workshops.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144314.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDMxNC5wbmciLCJpYXQiOjE3NTkyMjk0OTYsImV4cCI6MTc5MDc2NTQ5Nn0.RbctIUfoC7-80YjKuHwLCyg6faa1aFYgeEsCTdkAQSU", category: "club_leadership", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Ali Abbas", role: "Documentation Lead", description: "Maintaining documentation and knowledge base.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144336.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDMzNi5wbmciLCJpYXQiOjE3NTkyMjk2NjcsImV4cCI6MTc5MDc2NTY2N30.VUi0TE1R-cSAHjlZxRXd-djzR8gYOUYNCXFuqtXRPx0", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Umar Ayaan", role: "Operations Lead", description: "Handling logistics and operations for activities.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144406.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDQwNi5wbmciLCJpYXQiOjE3NTkyMjk3MjAsImV4cCI6MTc5MDc2NTcyMH0.ZRoUJdITb1ehz4W2NiV8eIgmJwKdBQIKhUj48y_6YA8", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
    { name: "Adil Mohammed", role: "Media Lead", description: "Managing social media and outreach content.", imageUrl: "https://sroormpbssxaujacbdsl.supabase.co/storage/v1/object/sign/images%20of%20leads/Screenshot%202025-09-30%20144427.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMzVlNzcyMi05YWQwLTQ1N2QtYWU5MS1lOTk5OWFhOTAzZDMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMgb2YgbGVhZHMvU2NyZWVuc2hvdCAyMDI1LTA5LTMwIDE0NDQyNy5wbmciLCJpYXQiOjE3NTkyNDkxMDUsImV4cCI6MTc5MDc4NTEwNX0.WwUKOE6ox8RuiIdpori_j0Mg4GTMHaIrSxtB3_9fR3U", category: "group_leads", linkedinUrl: null, githubUrl: null, twitterUrl: null, experience: null, publications: null, studentsMentored: null },
];

const leadershipData = rawLeadershipData.map(item => ({
    name: item.name,
    role: item.role,
    bio: item.description || '',
    image: item.imageUrl || '',
    category: item.category || ''
}));

// Navigation
function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    
    document.getElementById(page).classList.add('active');
    document.querySelector(`a[href="#${page}"]`).classList.add('active');
    document.getElementById('navLinks').classList.remove('active');
    
    window.scrollTo(0, 0);
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

// Show Events
let currentTab = 'upcoming';
function showEvents(type, button) {
    currentTab = type;
    document.querySelectorAll('.events-tabs .tab-button').forEach(btn => btn.classList.remove('active'));
    if (button) { button.classList.add('active'); }
    
    const container = document.getElementById('eventsContainer');
    container.innerHTML = '';
    
    eventsData[type].forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}" class="event-image">
            <div class="event-content">
                <div class="event-date">${event.date}</div>
                <h3>${event.title}</h3>
                <p>${event.description}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Load Leadership
function loadLeadership() {
    const container = document.getElementById('leadershipContainer');
    leadershipData.forEach(leader => {
        const card = document.createElement('div');
        card.className = 'leader-card' + (leader.category === 'faculty' ? ' faculty' : '');
        card.innerHTML = `
            ${leader.category === 'faculty' ? '<div class="faculty-badge">Faculty</div>' : ''}
            <img src="${leader.image}" alt="${leader.name}" class="leader-image">
            <div class="leader-name">${leader.name}</div>
            <div class="leader-role">${leader.role}</div>
            <div class="leader-bio">${leader.bio}</div>
        `;
        container.appendChild(card);
    });
}

// Setup form submission with dynamic URL
function setupFormSubmission() {
    const form = document.querySelector('form[action*="formsubmit.co"]');
    if (form) {
        // Set the current page URL with thank-you hash
        const currentUrl = window.location.origin + window.location.pathname + '#thank-you';
        const nextInput = form.querySelector('input[name="_next"]');
        if (nextInput) {
            nextInput.value = currentUrl;
        }
        
        // Add form submission handler
        form.addEventListener('submit', function(e) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
            }
            
            // Fallback: if redirect doesn't work, show thank you page after 3 seconds
            setTimeout(() => {
                if (window.location.hash !== '#thank-you') {
                    navigateTo('thank-you');
                }
            }, 3000);
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadLeadership();
    const firstTab = document.querySelector('.events-tabs .tab-button');
    showEvents('upcoming', firstTab);
    const initialPage = window.location.hash.slice(1) || 'home';
    navigateTo(initialPage);
    
    // Set up form submission
    setupFormSubmission();
});

// Handle navigation from URL hash
window.addEventListener('hashchange', () => {
    const page = window.location.hash.slice(1) || 'home';
    if (page === 'thank-you') {
        navigateTo('thank-you');
    } else {
        navigateTo(page);
    }
});

// Check for thank you page on initial load
if (window.location.hash === '#thank-you') {
    document.addEventListener('DOMContentLoaded', () => {
        navigateTo('thank-you');
    });
}
