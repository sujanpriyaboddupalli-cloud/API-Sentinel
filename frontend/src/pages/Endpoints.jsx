import React, { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlus } from "react-icons/fi";

import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import ApiTable from "../components/ApiTable";
import AddApiModal from "../components/AddApiModal";
import EditApiModal from "../components/EditApiModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import "../styles/table.css";

const BASE_URL = import.meta.env.VITE_API_URL;

const Endpoints = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");

  const [checkingId, setCheckingId] = useState(null);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addSubmitting, setAddSubmitting] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [editSubmitting, setEditSubmitting] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);

  const normalizeList = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.endpoints)) return data.endpoints;
    return [];
  };

  const fetchApis = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api`);
      setApis(normalizeList(res.data));
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Failed to load endpoints. Is the backend running?"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApis();
  }, [fetchApis]);

  // ---------- CRUD handlers ----------

  const handleAdd = async (payload) => {
    setAddSubmitting(true);
    try {
      const res = await axios.post(`${BASE_URL}/api`, payload);
      const created = res.data?.data || res.data;
      setApis((prev) => [...prev, created]);
      toast.success(`"${payload.name}" was added successfully`);
      setAddModalOpen(false);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to add endpoint. Please try again."
      );
    } finally {
      setAddSubmitting(false);
    }
  };

  const handleEdit = async (id, payload) => {
    setEditSubmitting(true);
    try {
      const res = await axios.put(`${BASE_URL}/api/${id}`, payload);
      const updated = res.data?.data || res.data;
      setApis((prev) =>
        prev.map((item) =>
          (item.id ?? item._id) === id ? { ...item, ...updated, ...payload } : item
        )
      );
      toast.success(`"${payload.name}" was updated successfully`);
      setEditModalOpen(false);
      setEditTarget(null);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to update endpoint. Please try again."
      );
    } finally {
      setEditSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteSubmitting(true);
    try {
      await axios.delete(`${BASE_URL}/api/${id}`);
      setApis((prev) => prev.filter((item) => (item.id ?? item._id) !== id));
      toast.success("Endpoint deleted successfully");
      setDeleteModalOpen(false);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to delete endpoint. Please try again."
      );
    } finally {
      setDeleteSubmitting(false);
    }
  };

  const handleCheck = async (api) => {
    const id = api.id ?? api._id;
    setCheckingId(id);
    try {
      const res = await axios.get(`${BASE_URL}/api/check/${id}`);
      const result = res.data?.data || res.data;
      setApis((prev) =>
        prev.map((item) =>
          (item.id ?? item._id) === id ? { ...item, ...result } : item
        )
      );
      toast.success(`"${api.name}" checked successfully`);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || `Failed to check "${api.name}"`
      );
    } finally {
      setCheckingId(null);
    }
  };

  // ---------- Search / Filter / Sort ----------

  const filteredSorted = useMemo(() => {
    let result = [...apis];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (api) =>
          (api.name || "").toLowerCase().includes(q) ||
          (api.url || api.path || "").toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter(
        (api) => (api.status || "").toLowerCase() === statusFilter
      );
    }

    if (sortField) {
      result.sort((a, b) => {
        let valA, valB;
        if (sortField === "name") {
          valA = (a.name || "").toLowerCase();
          valB = (b.name || "").toLowerCase();
        } else if (sortField === "responseTime") {
          valA = Number(a.responseTime ?? a.response_time ?? a.latency ?? 0);
          valB = Number(b.responseTime ?? b.response_time ?? b.latency ?? 0);
        }
        if (valA < valB) return sortDirection === "asc" ? -1 : 1;
        if (valA > valB) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [apis, search, statusFilter, sortField, sortDirection]);

  const handleSortChange = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const openEditModal = (api) => {
    setEditTarget(api);
    setEditModalOpen(true);
  };

  const openDeleteModal = (api) => {
    setDeleteTarget(api);
    setDeleteModalOpen(true);
  };

  return (
    <div className="page-content">
      <div className="dashboard-header">
        <div>
          <h2>Endpoints</h2>
          <p>Manage and monitor all registered API endpoints</p>
        </div>
      </div>

      <div className="endpoints-toolbar">
        <div className="endpoints-toolbar-left">
          <SearchBar value={search} onChange={setSearch} />
          <StatusFilter value={statusFilter} onChange={setStatusFilter} />
        </div>
        <button className="add-api-btn" onClick={() => setAddModalOpen(true)}>
          <FiPlus /> Add API
        </button>
      </div>

      <ApiTable
        apis={filteredSorted}
        loading={loading}
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={handleSortChange}
        onCheck={handleCheck}
        checkingId={checkingId}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
        hasActiveFilters={Boolean(search.trim()) || statusFilter !== "all"}
      />

      <AddApiModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAdd}
        submitting={addSubmitting}
      />

      <EditApiModal
        isOpen={editModalOpen}
        api={editTarget}
        onClose={() => {
          setEditModalOpen(false);
          setEditTarget(null);
        }}
        onSubmit={handleEdit}
        submitting={editSubmitting}
      />

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        api={deleteTarget}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={handleDelete}
        submitting={deleteSubmitting}
      />

      <ToastContainer
        position="top-right"
        theme="dark"
        autoClose={3000}
        newestOnTop
      />
    </div>
  );
};

export default Endpoints;
