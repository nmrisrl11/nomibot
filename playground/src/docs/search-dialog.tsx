import { useMemo } from "react";
import { useStaticSearch } from "fumadocs-core/search/client";
import {
	SearchDialog,
	SearchDialogClose,
	SearchDialogContent,
	SearchDialogFooter,
	SearchDialogHeader,
	SearchDialogIcon,
	SearchDialogInput,
	SearchDialogList,
	SearchDialogOverlay,
	type SharedProps,
} from "fumadocs-ui/components/dialog/search";
import type { SearchLink } from "fumadocs-ui/contexts/search";

export interface StaticDocsSearchDialogProps extends SharedProps {
	readonly links?: SearchLink[];
	readonly from?: string;
}

export default function StaticDocsSearchDialog({
	links = [],
	from = "/docs-search.json",
	...props
}: StaticDocsSearchDialogProps) {
	const search = useStaticSearch({ from });

	const defaultItems = useMemo(() => {
		if (links.length === 0) return null;
		return links.map(([name, url]) => ({
			type: "page" as const,
			id: name,
			content: name,
			url,
		}));
	}, [links]);

	return (
		<SearchDialog {...search} {...props}>
			<SearchDialogOverlay />
			<SearchDialogContent>
				<SearchDialogHeader>
					<SearchDialogIcon />
					<SearchDialogInput />
					<SearchDialogClose />
				</SearchDialogHeader>
				<SearchDialogList defaultItems={defaultItems} />
				<SearchDialogFooter />
			</SearchDialogContent>
		</SearchDialog>
	);
}
