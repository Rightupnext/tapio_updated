const NFCDesign = require("../models/nfcDesign.model");

/* -----------------------------------------
   SAVE OR UPDATE DESIGN
----------------------------------------- */
const replaceImageSources = (design, frontFile, backFile, objectFiles) => {
  if (!design) return design;

  const replaceSrc = (obj) => {
    if (!obj) return;

    // front background
    if (obj.src === "frontFile") {
      if (frontFile) {
        obj.src = "/" + frontFile.path.replace(/\\/g, "/");
        obj.crossOrigin = "anonymous";
      } else {
        obj.src = ""; // no file received — blank safely so Fabric doesn't 404
      }
      return;
    }

    // back background
    if (obj.src === "backFile") {
      if (backFile) {
        obj.src = "/" + backFile.path.replace(/\\/g, "/");
        obj.crossOrigin = "anonymous";
      } else {
        obj.src = "";
      }
      return;
    }

    // object images — "objectFile_N"
    if (typeof obj.src === "string" && obj.src.startsWith("objectFile_")) {
      const index = parseInt(obj.src.split("_")[1], 10);
      if (objectFiles[index]) {
        obj.src = "/" + objectFiles[index].path.replace(/\\/g, "/");
        obj.crossOrigin = "anonymous";
      } else {
        obj.src = ""; // file wasn't received — blank safely
      }
      return;
    }

    // already a real path — just ensure crossOrigin is set
    if (
      obj.src &&
      (obj.src.startsWith("/uploads") || obj.src.startsWith("http"))
    ) {
      obj.crossOrigin = "anonymous";
    }
  };

  // top-level objects
  design.objects?.forEach((obj) => {
    replaceSrc(obj);
    // recurse into fabric Groups
    obj.objects?.forEach(replaceSrc);
  });

  if (design.backgroundImage) {
    replaceSrc(design.backgroundImage);
  }

  return design;
};

exports.saveDesign = async (req, res) => {
  try {
    const designData = JSON.parse(req.body.design);

    let {
      designId,
      name,
      front,
      back,
      qr,
      textSettings,
      canvasSettings,
      zoom,
      borderRadius,
      side,
      orientation,
    } = designData;

    const frontFile = req.files?.frontFile?.[0];
    const backFile = req.files?.backFile?.[0];
    const objectFiles = req.files?.objectFile || [];

    // ✅ ADD THIS (IMPORTANT)
    const exportFront = req.files?.export_front_img?.[0];
    const exportBack = req.files?.export_back_img?.[0];

    front = replaceImageSources(front, frontFile, backFile, objectFiles);
    back = replaceImageSources(back, frontFile, backFile, objectFiles);

    let design;

    if (designId) {
      design = await NFCDesign.findOneAndUpdate(
        { _id: designId, user: req.user.id },
        {
          name,
          front,
          back,
          qr,
          textSettings,
          canvasSettings,
          zoom,
          borderRadius,
          side,
          orientation,

          // ✅ UPDATE ALSO HERE
          ...(exportFront && {
            export_front_img: "/" + exportFront.path.replace(/\\/g, "/"),
          }),
          ...(exportBack && {
            export_back_img: "/" + exportBack.path.replace(/\\/g, "/"),
          }),
        },
        { new: true },
      );
    } else {
      design = await NFCDesign.create({
        user: req.user.id,
        name,
        front,
        back,
        qr,
        textSettings,
        canvasSettings,
        zoom,
        borderRadius,
        side,
        orientation,

        // ✅ SAVE EXPORT IMAGES
        export_front_img: exportFront
          ? "/" + exportFront.path.replace(/\\/g, "/")
          : null,

        export_back_img: exportBack
          ? "/" + exportBack.path.replace(/\\/g, "/")
          : null,
      });
    }

    res.json({ success: true, design });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Save design failed" });
  }
};

/* -----------------------------------------
   UPDATE DESIGN BY ID
----------------------------------------- */
exports.updateDesign = async (req, res) => {
  try {
    const designData = JSON.parse(req.body.design);

    let {
      name,
      front,
      back,
      qr,
      textSettings,
      canvasSettings,
      zoom,
      borderRadius,
      side,
      orientation,
    } = designData;

    const frontFile = req.files?.frontFile?.[0];
    const backFile = req.files?.backFile?.[0];
    const objectFiles = req.files?.objectFile || [];

    // ✅ ADD THIS
    const exportFront = req.files?.export_front_img?.[0];
    const exportBack = req.files?.export_back_img?.[0];

    front = replaceImageSources(front, frontFile, backFile, objectFiles);
    back = replaceImageSources(back, frontFile, backFile, objectFiles);

    // ✅ PROPER UPDATE OBJECT
    const updateData = {
      name,
      front,
      back,
      qr,
      textSettings,
      canvasSettings,
      zoom,
      borderRadius,
      side,
      orientation,
    };

    if (exportFront) {
      updateData.export_front_img = "/" + exportFront.path.replace(/\\/g, "/");
    }

    if (exportBack) {
      updateData.export_back_img = "/" + exportBack.path.replace(/\\/g, "/");
    }

    const design = await NFCDesign.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updateData,
      { new: true },
    );

    if (!design) {
      return res.status(404).json({ message: "Design not found" });
    }

    res.json({ success: true, design });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};

/* -----------------------------------------
GET DESIGN BY ID
----------------------------------------- */

exports.getDesignById = async (req, res) => {
  try {
    const design = await NFCDesign.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!design) {
      return res.status(404).json({
        message: "Design not found",
      });
    }

    res.json({
      success: true,
      design,
    });
  } catch (err) {
    res.status(500).json({
      message: "Fetch design failed",
    });
  }
};

/* -----------------------------------------
GET USER DESIGNS
----------------------------------------- */

exports.getMyDesigns = async (req, res) => {
  try {
    const designs = await NFCDesign.find({ user: req.user.id })
      .select("_id user createdAt export_front_img export_back_img")
      .populate("user", "name")
      .sort({ createdAt: -1 });

    const formatted = designs.map((d) => ({
      _id: d._id,
      user: {
        _id: d.user?._id,
        name: d.user?.name,
      },
      createdAt: d.createdAt,

      // ✅ Use exported images instead of Fabric JSON
      frontImage: d.export_front_img || null,
      backImage: d.export_back_img || null,
    }));

    res.json({
      success: true,
      designs: formatted,
    });
  } catch (err) {
    res.status(500).json({
      message: "Fetch designs failed",
    });
  }
};

/* -----------------------------------------
DELETE DESIGN
----------------------------------------- */

exports.deleteDesign = async (req, res) => {
  try {
    const design = await NFCDesign.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!design) {
      return res.status(404).json({
        message: "Design not found",
      });
    }

    res.json({
      success: true,
      message: "Design deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: "Delete failed",
    });
  }
};
