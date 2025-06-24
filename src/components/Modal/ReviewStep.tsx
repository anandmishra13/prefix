import React, { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import CustomSearchBar from "../CustomSearchBar";

type RowData = Record<string, string | number>;

interface ReviewStepProps {
  selectedFile: File | null;
  fileURL: string | null;
  sheetData: RowData[];
}

const ReviewStep: React.FC<ReviewStepProps> = ({
  selectedFile,
  fileURL,
  sheetData,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredData = useMemo<RowData[]>(() => {
    if (!searchQuery) return sheetData;
    const query = searchQuery.toLowerCase();
    return sheetData.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query),
      ),
    );
  }, [searchQuery, sheetData]);

  return (
    <>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        Review Changes in Version:&nbsp;
        <b
          style={{
            color: "#1E7CE7",
            textDecoration: "underline",
            cursor: "pointer",
            fontWeight: "400",
            fontSize: "13px",
          }}
          onClick={() => fileURL && window.open(fileURL, "_blank")}
        >
          {selectedFile?.name}
        </b>
      </Typography>

      <CustomSearchBar
        sx={{ height: 32, minHeight: 32, width: 160, marginBottom: 10 }}
        value={searchQuery}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearchQuery(e.target.value)
        }
      />

      <Box sx={{ overflowX: "auto", maxHeight: "50vh" }}>
        {filteredData.length === 0 ? (
          <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
            No data found for the current filter or file is empty.
          </Typography>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "12px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#F5F5F5" }}>
                {sheetData.length > 0 &&
                  Object.keys(sheetData[0]).map((key) => (
                    <th
                      key={key}
                      style={{
                        textAlign: "left",
                        padding: "10px",
                        position: "sticky",
                        top: 0,
                        background: "#F5F5F5",
                        zIndex: 1,
                      }}
                    >
                      {key}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, idx) => (
                <tr key={idx}>
                  {Object.entries(row).map(([key, value], i, arr) => (
                    <td
                      key={key}
                      style={{
                        padding: 12,
                        color: i === arr.length - 1 ? "#047B00" : "inherit",
                        borderBottom: "1px solid #E0E0E0",
                      }}
                    >
                      {String(value ?? "--")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Box>
    </>
  );
};

export default ReviewStep;
