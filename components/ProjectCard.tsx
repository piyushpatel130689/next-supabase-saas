"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabaseClient";

type Project = {
  id: string;
  title: string;
  description: string;
  created_at: string;
};

export default function ProjectCard({
  project,
  onDelete,
  onEdit,
}: {
  project: Project;
  onDelete: (id: string) => void;
  onEdit: (project: Project) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this project?")) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/projects?id=${project.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        onDelete(project.id);
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{project.description}</p>
      <p className="mt-4 text-xs text-gray-400">
        Created {new Date(project.created_at).toLocaleDateString()}
      </p>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onEdit(project)}
          className="rounded-md bg-indigo-600 px-3 py-1 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}
