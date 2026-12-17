insert into public.projects (
  title, slug, category, location, year, size, status, summary, description,
  challenge, solution, cover_image_url, is_published, is_featured, sort_order
)
values
  (
    'Kololo Ridge Residence', 'kololo-ridge-residence', 'Residential', 'Kololo, Kampala', 2025,
    '560 m²', 'completed', 'A contemporary family home shaped around light, privacy, and the hillside view.',
    'A tailored family residence combining generous shared spaces with quieter private rooms.',
    'The sloping site called for careful planning to preserve the views while making every level practical.',
    'A stepped plan, durable local materials, and close coordination between design and construction.',
    'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ',
    true, true, 1
  ),
  (
    'Entebbe Commercial Plaza', 'entebbe-commercial-plaza', 'Commercial', 'Entebbe, Uganda', 2024,
    '1,800 m²', 'completed', 'A welcoming mixed-use destination with flexible retail and office spaces.',
    'A contemporary commercial building planned for everyday convenience and long-term flexibility.',
    'The brief required clear circulation and adaptable floor plates for several kinds of tenants.',
    'We paired a legible public frontage with flexible interior layouts and efficient services.',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
    true, true, 2
  ),
  (
    'Munyonyo Garden Villas', 'munyonyo-garden-villas', 'Residential', 'Munyonyo, Kampala', 2026,
    'Eight homes', 'ongoing', 'A small collection of garden homes designed for calm, connected living.',
    'A residential development with shaded outdoor areas, shared green space, and efficient layouts.',
    'The site needed to balance privacy for each home with a strong sense of community.',
    'Landscape-led planning creates individual outdoor rooms and a shared garden at the heart of the site.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    true, false, 3
  )
on conflict (slug) do nothing;

insert into public.project_images (project_id, image_url, caption, sort_order)
select p.id, gallery.image_url, gallery.caption, gallery.sort_order
from (values
  ('kololo-ridge-residence', 'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ', 'Kololo Ridge Residence', 1),
  ('entebbe-commercial-plaza', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80', 'Entebbe Commercial Plaza', 1),
  ('munyonyo-garden-villas', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80', 'Munyonyo Garden Villas', 1)
) as gallery(slug, image_url, caption, sort_order)
join public.projects p on p.slug = gallery.slug
on conflict (project_id, image_url) do nothing;

insert into public.services (title, slug, description, icon, sort_order, is_published)
values
  ('Architectural Design', 'architectural-design', 'Thoughtful residential and commercial architecture, developed around your brief, site, and budget.', 'architecture', 1, true),
  ('Project Management', 'project-management', 'Practical planning, coordination, and oversight to keep your project moving with clarity.', 'event_note', 2, true),
  ('Turnkey Construction', 'turnkey-construction', 'End-to-end construction with careful workmanship, clear communication, and a reliable handover.', 'construction', 3, true),
  ('Interior Design', 'interior-design', 'Comfortable, considered interiors that bring together materials, light, and daily use.', 'chair', 4, true)
on conflict (slug) do nothing;

insert into public.site_settings (key, value, is_public)
values
  ('hero', '{"eyebrow":"Architecture & Turnkey Construction · Uganda","headline":"We Build Your Dream","subtext":"Precision architectural design, structural engineering, and full-cycle construction for residential and commercial landmarks across Kampala and East Africa.","primaryCta":"Get a Free Quote","secondaryCta":"View Our Projects"}'::jsonb, true),
  ('contacts', '{"phone":"","email":"","address":"Kampala, Uganda","whatsapp":""}'::jsonb, true),
  ('social_links', '{"facebook":"","instagram":"","linkedin":""}'::jsonb, true),
  ('stats', '{"yearsExperience":12,"projectsDelivered":48,"teamMembers":32,"clientCommitment":100}'::jsonb, true)
on conflict (key) do nothing;
