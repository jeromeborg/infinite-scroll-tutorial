export type Author = {
    id: number;
    fullname: string;
};

export type Post = {
    id: number;
    title: string;
    body: string;
    author_id: number;
    author: Author;
};

export interface PaginatedResponse<T = Post | null> {
    current_page: number;
    data: T[];
    first_page_url: string | null;
    from: number;
    last_page: number;
    last_page_url: string;
    links: {
        url: string | null;
        label: string;
        page: number | null;
        active: boolean;
    }[];
    next_page_url: string;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}
