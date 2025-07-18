
export const load = async ({ data }: { data: { form?: any } }) => {
	return {
		form: data.form ?? null
	};
};
