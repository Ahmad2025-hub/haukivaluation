export const load = async ({ data }: { data: { form?: any; questions?: any } }) => {
	return {
		...data, 
		form: data.form ?? null
	};
};
