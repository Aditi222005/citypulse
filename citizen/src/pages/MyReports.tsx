import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, ThumbsUp, MapPin } from "lucide-react";

interface Issue {
  _id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  location: {
    address: string;
    city: string;
    state: string;
    zipCode?: string;
  };
  upvoteCount: number;
  commentCount: number;
  daysSinceReported: number;
  images?: { url: string; caption?: string }[];
  createdAt: string;
}

const MyReports = () => {
  const [reports, setReports] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch issues reported by the logged-in user
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token"); // assuming JWT stored in localStorage
        const res = await fetch("http://localhost:5000/api/issues/my-reports", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setReports(data);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Loading your reports...</p>;
  }

  if (reports.length === 0) {
    return <p className="text-center text-gray-500">No reports found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {reports.map((report) => (
        <Card key={report._id} className="shadow-lg rounded-2xl hover:shadow-xl transition">
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              {report.title}
              <Badge variant="outline">{report.status}</Badge>
            </CardTitle>
            <CardDescription className="text-sm text-gray-600">
              {report.category} • {report.priority.toUpperCase()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Image preview */}
            {report.images && report.images.length > 0 && (
              <img
                src={report.images[0].url}
                alt={report.images[0].caption || "Issue image"}
                className="rounded-xl mb-3 max-h-48 object-cover w-full"
              />
            )}

            {/* Description */}
            <p className="text-gray-700 mb-2 line-clamp-3">{report.description}</p>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin size={16} />
              <span>
                {report.location.address}, {report.location.city}
              </span>
            </div>

            {/* Stats */}
            <div className="flex justify-between items-center text-sm text-gray-500 mt-3">
              <div className="flex gap-4">
                <span className="flex items-center gap-1">
                  <ThumbsUp size={16} /> {report.upvoteCount}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={16} /> {report.commentCount}
                </span>
              </div>
              <span>{report.daysSinceReported} days ago</span>
            </div>

            {/* View / Update Button */}
            <div className="mt-4">
              <Button variant="secondary" size="sm">
                View Details
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MyReports;
