export const curriculumGroups = [
	{
		code: '0',
		name: { tr: 'Bilim tarihi ve başlangıç', en: 'History and foundations' },
		count: 3,
		scope: {
			tr: 'Matematiksel fiziğin tarihsel gelişimi, araştırma alanlarının haritası ve ortak notasyon.',
			en: 'The historical development of mathematical physics, a map of research areas, and shared notation.',
		},
	},
	{
		code: 'A',
		name: { tr: 'Analitik ve geometrik mekanik', en: 'Analytical and geometric mechanics' },
		count: 8,
		scope: {
			tr: 'Varyasyonlar hesabından Hamilton mekaniğine, geometrik formülasyonlara ve kısıtlı sistemlere.',
			en: 'From the calculus of variations to Hamiltonian mechanics, geometric formulations, and constrained systems.',
		},
	},
	{
		code: 'B',
		name: { tr: 'İntegrallenebilirlik ve süperintegrallenebilirlik', en: 'Integrability and superintegrability' },
		count: 9,
		scope: {
			tr: 'Hamilton sistemleri, ilk integraller, ayırma yöntemleri, cebirsel yapılar ve kaos.',
			en: 'Hamiltonian systems, first integrals, separation methods, algebraic structures, and chaos.',
		},
	},
	{
		code: 'C',
		name: { tr: 'Diferansiyel geometri ve topoloji', en: 'Differential geometry and topology' },
		count: 9,
		scope: {
			tr: 'Manifoldlar, tensörler, bağlantılar, eğrilik, Lie grupları ve topolojik araçlar.',
			en: 'Manifolds, tensors, connections, curvature, Lie groups, and topological tools.',
		},
	},
	{
		code: 'D',
		name: { tr: 'Genel görelilik ve klasik alan teorisi', en: 'General relativity and classical field theory' },
		count: 8,
		scope: {
			tr: 'Uzayzaman geometrisi, Einstein denklemleri, alanların varyasyonu ve fiziksel gözlemciler.',
			en: 'Spacetime geometry, Einstein equations, field variation, and physical observers.',
		},
	},
	{
		code: 'E',
		name: { tr: 'Kara delikler ve kesin uzayzamanlar', en: 'Black holes and exact spacetimes' },
		count: 10,
		scope: {
			tr: 'Kerr ve diğer çözümler, ufuklar, tekillikler, geodezikler ve temel uzayzaman geometrileri.',
			en: 'Kerr and other solutions, horizons, singularities, geodesics, and core spacetime geometries.',
		},
	},
	{
		code: 'F',
		name: { tr: 'Geometrik simetriler ve ayrılabilirlik', en: 'Geometric symmetries and separability' },
		count: 9,
		scope: {
			tr: 'Killing alanları ve tensörleri, gizli simetriler, Carter sabiti ve denklemlerin ayrılması.',
			en: 'Killing fields and tensors, hidden symmetries, the Carter constant, and equation separability.',
		},
	},
	{
		code: 'G',
		name: { tr: 'Madde, kozmoloji ve solucan delikleri', en: 'Matter, cosmology, and wormholes' },
		count: 8,
		scope: {
			tr: 'Enerji-momentum kaynakları, kozmolojik geometriler, enerji koşulları ve solucan delikleri.',
			en: 'Energy-momentum sources, cosmological geometries, energy conditions, and wormholes.',
		},
	},
	{
		code: 'H',
		name: { tr: 'Alternatif ve yüksek eğrilikli kütleçekim', en: 'Alternative and higher-curvature gravity' },
		count: 10,
		scope: {
			tr: 'Modifiye kütleçekim, eğrilik düzeltmeleri ve skaler-tensör teorileri.',
			en: 'Modified gravity, curvature corrections, and scalar-tensor theories.',
		},
	},
	{
		code: 'I',
		name: { tr: 'Korunum yasaları ve kütleçekim yükleri', en: 'Conservation laws and gravitational charges' },
		count: 6,
		scope: {
			tr: 'Noether teoremi, akılar, sınır yükleri ve kütleçekimsel korunum nicelikleri.',
			en: 'Noether’s theorem, fluxes, boundary charges, and conserved gravitational quantities.',
		},
	},
	{
		code: 'J',
		name: { tr: 'Pertürbasyonlar, kararlılık ve dalgalar', en: 'Perturbations, stability, and waves' },
		count: 7,
		scope: {
			tr: 'Doğrusallaştırma, kararlılık, dalga denklemleri ve kütleçekim dalgaları.',
			en: 'Linearization, stability, wave equations, and gravitational waves.',
		},
	},
	{
		code: 'K',
		name: { tr: 'Kuantum teorileri ve modern matematiksel fizik', en: 'Quantum theories and modern mathematical physics' },
		count: 7,
		scope: {
			tr: 'Kuantum mekaniği, alan teorileri, kuantum kütleçekimi ve ileri geometrik yapılar.',
			en: 'Quantum mechanics, field theories, quantum gravity, and advanced geometric structures.',
		},
	},
	{
		code: 'L',
		name: { tr: 'Araştırma yöntemleri ve akademik kültür', en: 'Research methods and academic culture' },
		count: 6,
		scope: {
			tr: 'Makale okuma, literatür taraması, sembolik hesaplama ve akademik yazım.',
			en: 'Paper reading, literature searches, symbolic computation, and academic writing.',
		},
	},
] as const;
