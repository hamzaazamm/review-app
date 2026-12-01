import { SEARCH_DEBOUNCE_MS } from "@/utils/constants/emails";
import { useState, useCallback, useEffect } from "react";
import { useLocation, useNavigate, useNavigation } from "react-router";

export function useRequestHistoryFilters({ historyStatus, historySearch }) {
    const location = useLocation();
    const navigate = useNavigate();
    const navigation = useNavigation();

    const [statusFilter, setStatusFilter] = useState(historyStatus);
    const [searchQuery, setSearchQuery] = useState(historySearch);

    const loadingStatus =
        navigation.state === "loading" &&
        navigation.location?.pathname === location.pathname
            ? new URLSearchParams(navigation.location.search).get("hs") || "all"
            : null;

    const onPageChange = useCallback(
        (newPage) => {
            const params = new URLSearchParams(location.search);
            params.set("hp", String(newPage));
            navigate(`?${params.toString()}`);
        },
        [location.search, navigate]
    );

    const onStatusChange = useCallback(
        (val) => {
            setStatusFilter(val);
            const params = new URLSearchParams(location.search);
            if (val === "all") {
                params.delete("hs");
            } else {
                params.set("hs", val);
            }
            params.set("hp", "1");
            navigate(`?${params.toString()}`);
        },
        [location.search, navigate]
    );

    const onSearchChange = useCallback((val) => {
        setSearchQuery(val);
    }, []);

    const onSearchClear = useCallback(() => {
        setSearchQuery("");
        const params = new URLSearchParams(location.search);
        params.delete("hq");
        params.set("hp", "1");
        navigate(`?${params.toString()}`);
    }, [location.search, navigate]);

    useEffect(() => {
        setStatusFilter(historyStatus);
    }, [historyStatus]);

    useEffect(() => {
        setSearchQuery(historySearch);
    }, [historySearch]);

    useEffect(() => {
        if (searchQuery.trim() === historySearch) return undefined;

        const timer = window.setTimeout(() => {
            const params = new URLSearchParams(location.search);
            const query = searchQuery.trim();
            if (query) {
                params.set("hq", query);
            } else {
                params.delete("hq");
            }
            params.set("hp", "1");
            navigate(`?${params.toString()}`, { replace: true });
        }, SEARCH_DEBOUNCE_MS);

        return () => window.clearTimeout(timer);
    }, [historySearch, searchQuery, location.search, navigate]);

    return { statusFilter, searchQuery, loadingStatus, onPageChange, onStatusChange, onSearchChange, onSearchClear };
}
