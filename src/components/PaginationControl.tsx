import React from "react";
import { Box, Typography, Button } from "@mui/material";

interface PaginationControlsProps {
  page: number;
  rowsPerPage: number;
  totalItems: number;
  onPrevious: () => void;
  onNext: () => void;
}

const PaginationControls: React.FC<PaginationControlsProps> = ({
  page,
  rowsPerPage,
  totalItems,
  onPrevious,
  onNext,
}) => {
  const totalPages = Math.ceil(totalItems / rowsPerPage);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 1.5,
        px: 2,
      }}
    >
      <Typography variant="body2">
        Page: {page + 1} of {totalPages}
      </Typography>

      <Box>
        <Button
          variant="outlined"
          onClick={onPrevious}
          disabled={page === 0}
          sx={{
            mr: 1,
            color: "#344054",
            borderColor: "#D0D5DD",
            p: "0.3rem",
            fontSize: "0.7rem",
            "&:hover": {
              borderColor: "#D0D5DD",
              backgroundColor: "#f9fafb",
            },
          }}
        >
          Previous
        </Button>
        <Button
          variant="outlined"
          onClick={onNext}
          disabled={page + 1 >= totalPages}
          sx={{
            mr: 1,
            color: "#344054",
            borderColor: "#D0D5DD",
            p: "0.3rem",
            fontSize: "0.7rem",
            "&:hover": {
              borderColor: "#D0D5DD",
              backgroundColor: "#f9fafb",
            },
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default PaginationControls;
