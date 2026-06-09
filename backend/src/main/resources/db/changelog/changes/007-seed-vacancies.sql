--liquibase formatted sql

--changeset s0m31:seed-vacancies-v2_1
delete from job_applications;
delete from vacancies;

insert into vacancies (title, department, location, employment_type, about, responsibilities, requirements, offers, posted_at) values
(
    'Production Manager', 
    'PRODUCTION', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'We are looking for an experienced Production Manager to oversee daily operations at our canning facility in Beregove. You will be responsible for ensuring production targets are met while maintaining the highest food safety standards.',
    '["Oversee daily production schedules and workflows", "Ensure full compliance with HACCP and international food safety standards", "Supervise and mentor factory floor teams", "Optimize resource utilization to minimize waste", "Coordinate with the maintenance team to ensure equipment uptime"]',
    '["At least 5 years of management experience in food manufacturing", "Strong knowledge of canning technologies and automated lines", "Degree in Food Technology or Industrial Engineering", "Proven leadership and conflict-resolution skills"]',
    '["Competitive salary package", "Annual performance-based bonuses", "Relocation assistance for candidates from other regions", "Comprehensive health insurance"]',
    '2026-05-20 09:00:00'
),
(
    'Quality Control Specialist', 
    'QUALITY_CONTROL', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'Join our laboratory team to ensure that every jar leaving our factory meets our quality promise. This role is critical for maintaining our reputation for excellence in canned goods.',
    '["Conduct physical and chemical analysis of raw materials and finished products", "Monitor sterilization processes and temperature logs", "Audit production lines for hygiene and safety compliance", "Document and report any quality deviations immediately", "Participate in internal and external HACCP audits"]',
    '["University degree in Chemistry, Biology, or Food Science", "Practical knowledge of ISO 22000 and HACCP systems", "High level of attention to detail", "Minimum 2 years of experience in a food lab environment"]',
    '["Modern laboratory environment", "Continuous professional development and training", "Stable work in a leading regional enterprise", "Full social security package"]',
    '2026-05-21 10:30:00'
),
(
    'Warehouse Operator', 
    'LOGISTICS', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'As a Warehouse Operator, you will handle the pulse of our factory—managing incoming raw materials and outgoing shipments of our famous canned products.',
    '["Operate forklifts to move pallets of finished goods", "Receive and verify incoming raw materials from local farmers", "Prepare shipments for retail distributors", "Update inventory records using our digital warehouse system", "Maintain organization and cleanliness in storage areas"]',
    '["Valid forklift operator license", "Previous experience in warehouse logistics", "Ability to work in a multi-shift system", "Basic computer literacy for inventory tracking"]',
    '["Shift-based bonuses", "Subsidized meals in the factory canteen", "Comfortable work uniform provided", "Reliable and timely payments"]',
    '2026-05-22 08:45:00'
),
(
    'Canning Line Operator', 
    'PRODUCTION', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'We are seeking a technically-minded individual to operate our automated filling and sealing machinery on the main production floor.',
    '["Set up and adjust automated canning equipment", "Monitor filling levels and sealing integrity in real-time", "Perform routine cleaning and sanitation of the machinery", "Identify and report technical malfunctions to the maintenance team", "Maintain detailed production logs"]',
    '["Technical background or experience with industrial machinery", "Strong sense of responsibility and discipline", "Ability to work efficiently in a high-paced environment", "Commitment to personal and food hygiene standards"]',
    '["Structured on-the-job training program", "Opportunities for technical skill advancement", "Shift allowances and overtime pay", "Friendly and supportive team environment"]',
    '2026-05-23 07:15:00'
),
(
    'Maintenance Engineer', 
    'MAINTENANCE', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'Keep our factory running! We need a skilled engineer to maintain our specialized canning lines, boilers, and conveyor systems.',
    '["Perform preventive maintenance on all factory equipment", "Diagnose and repair mechanical and electrical failures", "Manage the inventory of critical spare parts", "Supervise installation of new production machinery", "Ensure all safety guards and emergency systems are operational"]',
    '["Degree in Mechanical or Electrical Engineering", "At least 3 years of experience with industrial machinery", "Ability to read technical drawings and schematics", "Problem-solving mindset and availability for emergencies"]',
    '["High-quality professional tools and equipment", "Technical workshops and external certifications", "Highly competitive compensation", "Paid mobile allowance"]',
    '2026-05-23 14:00:00'
),
(
    'Procurement Specialist', 
    'ADMINISTRATION', 
    'Mukachevo, Ukraine', 
    'FULL_TIME', 
    'Based in our Mukachevo regional office, you will manage relationships with local farmers and packaging suppliers to ensure a steady flow of high-quality inputs.',
    '["Negotiate prices and delivery terms with raw material suppliers", "Manage procurement contracts and documentation", "Monitor seasonal harvest trends and prices in the region", "Coordinate with logistics for timely delivery of materials", "Search for new reliable suppliers of glass and tin packaging"]',
    '["Experience in supply chain management or procurement", "Strong negotiation and communication skills", "Advanced knowledge of Excel and procurement software", "Fluency in Ukrainian and English (Hungarian is a plus)"]',
    '["Modern office in Mukachevo city center", "Flexible working hours and remote options", "Company laptop and phone", "Opportunity to work with international suppliers"]',
    '2026-05-24 11:00:00'
),
(
    'Sales Manager (B2B)', 
    'SALES', 
    'Uzhhorod, Ukraine', 
    'FULL_TIME', 
    'Expand our reach across Ukraine and beyond. You will represent our cannery to major retail chains and wholesale distributors.',
    '["Develop and execute B2B sales strategies", "Identify and contact potential retail partners and distributors", "Prepare and present commercial proposals for our product range", "Negotiate volume discounts and distribution agreements", "Attend food industry trade shows and exhibitions"]',
    '["Proven track record in FMCG sales", "Excellent presentation and networking skills", "Self-motivated with a results-oriented approach", "Valid driver’s license and willingness to travel"]',
    '["Base salary plus attractive commission structure", "Company car for business travel", "Professional networking opportunities", "Autonomy in managing your sales territory"]',
    '2026-05-24 15:30:00'
),
(
    'Accountant', 
    'ACCOUNTING', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'Join our finance department to handle the complex accounting needs of a large-scale manufacturing enterprise.',
    '["Process invoices, payments, and bank transactions", "Prepare monthly, quarterly, and annual tax reports", "Manage payroll for factory and office employees", "Maintain fixed asset registers and depreciation logs", "Ensure compliance with Ukrainian accounting standards"]',
    '["Degree in Accounting or Finance", "Deep understanding of Ukrainian tax legislation", "Proficiency in 1C:Enterprise and specialized accounting software", "At least 3 years of experience in an industrial environment"]',
    '["Stable and prestigious employment", "Access to professional legal and tax databases", "Regular training on legislative updates", "Modern office environment at the factory"]',
    '2026-05-25 09:15:00'
),
(
    'HR Specialist', 
    'HR', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'Help us build the best team in the region. You will manage the entire employee lifecycle for our diverse workforce.',
    '["Coordinate recruitment for both factory and office roles", "Manage employee onboarding and offboarding processes", "Handle personnel files and labor contracts", "Organize health and safety training for new employees", "Support a positive workplace culture and employee engagement"]',
    '["University degree in HR, Psychology, or related field", "Solid understanding of Ukrainian Labor Law", "Strong interpersonal and communication skills", "Empathy and ability to handle sensitive information"]',
    '["Friendly and inclusive team culture", "Budget for personal and professional development", "Modern workspace and ergonomic equipment", "Active role in shaping company culture"]',
    '2026-05-25 10:45:00'
),
(
    'Logistics Coordinator', 
    'LOGISTICS', 
    'Beregove, Ukraine', 
    'FULL_TIME', 
    'Optimize the journey of our products from Beregove to dinner tables across the country.',
    '["Coordinate with transportation companies for product dispatch", "Optimize delivery routes to reduce costs and time", "Prepare all necessary shipping and export documentation", "Monitor cargo status and handle any transit issues", "Collaborate with warehouse and sales teams for inventory planning"]',
    '["Experience in transport logistics or freight forwarding", "Strong geographical knowledge of the region and country", "Ability to multitask and solve problems under pressure", "Good organizational and communication skills"]',
    '["Dynamic and fast-paced work environment", "Performance bonuses based on efficiency KPIs", "Career growth opportunities in a growing department", "Modern logistics software tools"]',
    '2026-05-25 13:20:00'
);
